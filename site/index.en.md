## What is Blood? {#blood-nedir}

Blood is a systems programming language that checks memory safety at compile time. The compiler tracks who can modify a value and how long borrowed data can be used. You don't need to write lifetime annotations.

## Your first program {#ilk-programin}

Create a file named `hello.blood` and paste in the following code. This program prints a greeting to the terminal.

```blood
namespace hello

pub fn main() needs { std.sys.Stdio } fails { std.sys.IoError } {
    std.sys.Stdio.write_out("Hello, Blood!\n")?
}
```

`needs` lists the services the program uses. `fails` lists the errors it can return. The trailing `?` passes a write error back to the caller.

## Run the program {#programi-calistir}

Install the [Blood tools](https://github.com/anomalyco/blood/releases/latest) and Clang 16 or later. Run this command in the directory containing your file.

```sh
blood run hello.blood
```

You should see `Hello, Blood!` in your terminal.

## Create a project {#proje-olustur}

When you need multiple files and tests, create a package. These commands set up a project, check the code, run the tests and start the program.

```sh
blood new hello
cd hello
blood check
blood test
blood run
```

## Next steps {#sonraki-adimlar}

- Explore types, functions and loops in [Language basics](../docs/guide/language.md).
- Learn when you can read, change or move a value in [Ownership and memory](../docs/guide/ownership.md).
- Pick an [example project](../examples/README.md) to explore its source code.
