#!/usr/bin/env python3
"""Mirror of the fill-answer matching engine (app/js/quiz.js) used to verify
behavior locally where no JS runtime exists. Run alongside the JS unit tests
in tests/answer-validation.test.js (same fixture matrix + data-driven checks
against the real question files)."""
import re


def normalize_answer(s):
    return re.sub(r'\s+', ' ', ('' if s is None else str(s)).strip()).lower()


def split_answer_acronym(answer):
    m = re.match(r'^(.*?)\s*\(([A-Z0-9]{2,})\)\s*$', '' if answer is None else str(answer))
    return {'full': m.group(1), 'acronym': m.group(2).lower()} if m else None


def accepted_answer_forms(q):
    forms = ['' if q.get('answer') is None else str(q['answer'])]
    parts = split_answer_acronym(q.get('answer'))
    if parts:
        forms.append(parts['full'])
        forms.append(parts['acronym'])
    for a in q.get('accepts') or []:
        forms.append(a)
    return [f for f in (normalize_answer(x) for x in forms) if f != '']


def check_fill(q, user_answer):
    return normalize_answer(user_answer) in accepted_answer_forms(q)


def check_answer(q, user_answer):
    t = q.get('type')
    if t == 'mcq':
        return user_answer == q.get('_correctShuffled')
    if t == 'multi':
        correct = ','.join(sorted(str(x) for x in (q.get('_correctShuffled') or [])))
        given = ','.join(sorted(str(x) for x in (user_answer or [])))
        return correct == given
    if t == 'tf':
        return user_answer == q.get('answer')
    if t == 'fill':
        return check_fill(q, user_answer)
    if t == 'command_match':
        if q.get('_invalid') or not isinstance(user_answer, list):
            return False
        correct = q.get('_correctDescIdx') or []
        if len(user_answer) != len(correct):
            return False
        return all(int(user_answer[i]) == correct[i] for i in range(len(correct)))
    return False


FAILED = 0


def expect(label, actual, expected):
    global FAILED
    if actual == expected:
        return
    FAILED += 1
    print('FAIL:', label, 'expected', expected, 'got', actual)


def check(q, inp, expected, label):
    expect('%s / %r' % (label, inp), check_answer(q, inp), expected)


CA = {'type': 'fill', 'answer': 'Certificate Authority'}
CA_ACR = {'type': 'fill', 'answer': 'Certificate Authority (CA)'}
DNS_ACR = {'type': 'fill', 'answer': 'Domain Name System (DNS)'}
LAMP = {'type': 'fill', 'answer': 'LAMP', 'accepts': ['LAMP stack', 'Linux Apache MySQL PHP']}
IPP = {'type': 'fill', 'answer': 'IPP', 'accepts': ['Internet Printing Protocol']}
CA_Q = {'type': 'fill', 'answer': 'Certificate Authority (CA)', 'accepts': ['a certificate authority']}
LDAP = {'type': 'fill', 'answer': 'LDAP', 'accepts': ['Lightweight Directory Access Protocol']}


def main():
    # 1. case-insensitive
    check(CA, 'Certificate Authority', True, 'exact case')
    check(CA, 'certificate authority', True, 'lower')
    check(CA, 'CERTIFICATE AUTHORITY', True, 'upper')
    check(CA, 'Certificate authority', True, 'mixed')
    # 2. whitespace
    check(CA, '  Certificate Authority  ', True, 'outer spaces')
    check(CA, 'certificate   authority', True, 'inner spaces')
    check(CA, 'certificate\tauthority', True, 'tab')
    # 3. acronyms
    check(CA_ACR, 'Certificate Authority (CA)', True, 'canonical parens')
    check(CA_ACR, 'Certificate Authority', True, 'full alone')
    check(CA_ACR, 'CA', True, 'acronym')
    check(CA_ACR, 'ca', True, 'acronym lower')
    check(DNS_ACR, 'DNS', True, 'dns acronym')
    check(DNS_ACR, 'dns', True, 'dns acronym lower')
    check(DNS_ACR, 'Domain Name System', True, 'dns full')
    # 4. accepts
    check(LAMP, 'lamp', True, 'lamp canonical')
    check(LAMP, 'LAMP stack', True, 'lamp stack')
    check(LAMP, 'linux apache mysql php', True, 'lamp expansion')
    check(LAMP, 'lamps', False, 'lamp near-miss')
    check(IPP, 'Internet Printing Protocol', True, 'ipp full')
    check(IPP, 'ipp', True, 'ipp acronym')
    check(IPP, 'printing', False, 'ipp shared word')
    # 5. certificate authority shape
    for good in ['Certificate Authority (CA)', 'certificate authority', 'CA', 'ca', 'a certificate authority']:
        check(CA_Q, good, True, 'ca-good')
    for bad in ['Certificate', 'Authority', 'Certificate Management', 'Certificate of Authority']:
        check(CA_Q, bad, False, 'ca-bad')
    # 6. invalid
    check(CA, 'Certificate', False, 'partial 1')
    check(CA, 'Authority', False, 'partial 2')
    check(CA, 'Certificate Management', False, 'shared word')
    check(CA, 'certificate authorit', False, 'typo')
    check(CA, '', False, 'empty')
    # 7. other types
    expect('tf t', check_answer({'type': 'tf', 'answer': True}, True), True)
    expect('tf f', check_answer({'type': 'tf', 'answer': True}, False), False)
    expect('mcq t', check_answer({'type': 'mcq', '_correctShuffled': 2}, 2), True)
    expect('mcq f', check_answer({'type': 'mcq', '_correctShuffled': 2}, 1), False)
    expect('multi t', check_answer({'type': 'multi', '_correctShuffled': [1, 0]}, [1, 0]), True)
    expect('multi f', check_answer({'type': 'multi', '_correctShuffled': [1, 0]}, [0, 2]), False)
    expect('cm t', check_answer({'type': 'command_match', '_correctDescIdx': [2, 0]}, [2, 0]), True)
    expect('cm f', check_answer({'type': 'command_match', '_correctDescIdx': [2, 0]}, [0, 2]), False)
    # 8. helpers
    expect('normalize', normalize_answer('  Certificate   Authority\t\n '), 'certificate authority')
    expect('normalize null', normalize_answer(None), '')
    ac = split_answer_acronym('Certificate Authority (CA)')
    expect('acronym full', ac['full'] if ac else None, 'Certificate Authority')
    expect('acronym token', ac['acronym'] if ac else None, 'ca')
    expect('acronym none', split_answer_acronym('Certificate Authority'), None)
    expect('acronym prose', split_answer_acronym('chmod (change mode)'), None)

    # ---- data-driven checks against the actual question files ----
    import glob
    src = '\n'.join(open(f, encoding='utf-8').read() for f in glob.glob('certifications/linux-plus/questions/*.js'))
    m = re.search(r'answer:\s*"Certificate Authority \(CA\)"\s*,\s*accepts:\s*\["a certificate authority"\]', src)
    expect('data: CA question present', m is not None, True)

    print('FAILED=%d' % FAILED)
    if FAILED:
        raise SystemExit(1)
    print('ALL ENGINE + DATA CHECKS OK')


if __name__ == '__main__':
    main()