export const LANGUAGES = [
  { id: "python",     label: "Python 3",   icon: "🐍", fileName: "main.py"  },
  { id: "javascript", label: "JavaScript", icon: "🟨", fileName: "main.js"  },
  { id: "cpp",        label: "C++",        icon: "⚙️", fileName: "main.cpp" },
  { id: "java",       label: "Java",       icon: "☕", fileName: "Main.java"},
  { id: "c",          label: "C",          icon: "🔵", fileName: "main.c"   },
];

export const TIME_LIMITS  = ["1 sec", "2 sec", "3 sec", "5 sec"];
export const MEMORY_LIMITS = ["256 MB", "512 MB", "1024 MB"];

export const DEFAULT_CODE = {
  python: `# Write your code here\na = int(input())\nb = int(input())\nsum = a + b\nprint("Sum is:", sum)`,
  javascript: `// Write your code here\nconst lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');\nconst a = parseInt(lines[0]);\nconst b = parseInt(lines[1]);\nconsole.log("Sum is:", a + b);`,
  cpp: `#include<bits/stdc++.h>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    cout << "Sum is: " << a+b << endl;\n    return 0;\n}`,
  java: `import java.util.Scanner;\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        System.out.println("Sum is: " + (a+b));\n    }\n}`,
  c: `#include<stdio.h>\nint main(){\n    int a, b;\n    scanf("%d %d", &a, &b);\n    printf("Sum is: %d\\n", a+b);\n    return 0;\n}`,
};