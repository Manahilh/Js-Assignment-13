
        // 1. Declare 3 variables in one statement
        var firstName, lastName, age;

        // 2. Declare 5 legal & 5 illegal variable names
        // Legal variable names:
        var userName, $price, _total, first_name, name1;

        // Illegal variable names (these will cause errors if uncommented)
        // var 123name;      // cannot start with number
        // var user name;    // cannot have space
        // var @value;       // cannot use special characters
        // var my-variable;  // cannot use hyphen
        // var for;          // cannot use JS reserved keyword

        // 3. Display rules in browser
        document.write("Variable names can only contain letters, numbers, $ and _. For example: $my_1stVariable<br>");
        document.write("Variable names must begin with a letter, $ or _. For example: $name, _name or name<br>");
        document.write("Variable names are case sensitive<br>");
        document.write("Variable names should not be JS keywords");
    