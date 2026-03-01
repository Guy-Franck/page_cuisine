VAR
    c: CHAR;
    len, words, vowels : INTEGER:= 0;
BEGIN
    REPEAT
        READ(c);
        len:= len + 1;

        IF(c = 'a' OR c = 'e' OR c = 'i' OR c = 'o' OR c = 'u' OR c = 'y' OR c = 'A' OR c = 'E' OR c = 'I' OR c = 'O' OR c = 'U' OR c = 'Y') THEN
            vowels:= vowels + 1;
        END_IF

        IF(c = ' ' OR c = '.') THEN
            words:= words + 1;
        END_IF
    UNTIL(c = '.');

    WRITE(len, words, vowels);
END