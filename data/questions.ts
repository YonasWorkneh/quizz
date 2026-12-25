export interface TriviaQuestion {
  id: number;
  topic: string;
  question: string;
  /** Multiple-choice options stored internally for answer structure; not displayed on the question screen. */
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const arduinoQuestions: TriviaQuestion[] = [
  {
    id: 1,
    topic: "Platform Basics",
    question: "What is Arduino?",
    options: [
      "An open-source electronics platform with a programmable microcontroller board and software",
      "A brand of smartphone operating system",
      "A type of battery used only in electric cars",
      "A web browser built for robotics",
    ],
    correctAnswer:
      "An open-source electronics platform with a programmable microcontroller board and software",
    explanation:
      "Arduino combines easy-to-use microcontroller hardware boards and programming software so anyone can build interactive electronics projects.",
  },
  {
    id: 2,
    topic: "Software Tools",
    question: "What is the main purpose of the Arduino IDE?",
    options: [
      "To write, compile, and upload code to an Arduino board",
      "To physically solder electronic components together",
      "To charge the Arduino's internal battery",
      "To design 3D-printed robot cases",
    ],
    correctAnswer: "To write, compile, and upload code to an Arduino board",
    explanation:
      "IDE stands for Integrated Development Environment. It lets you write sketches, check them for errors, and upload them over USB to your Arduino.",
  },
  {
    id: 3,
    topic: "Sketch Structure",
    question:
      "What is the key difference between `setup()` and `loop()` in an Arduino sketch?",
    options: [
      "`setup()` runs once when the board starts, while `loop()` runs over and over continuously",
      "`setup()` runs continuously, while `loop()` runs only once",
      "`setup()` is only for LEDs, while `loop()` is only for buttons",
      "Both functions run at the exact same time only when a button is pressed",
    ],
    correctAnswer:
      "`setup()` runs once when the board starts, while `loop()` runs over and over continuously",
    explanation:
      "Use `setup()` for one-time initialization like configuring pins, and place your main behavior inside `loop()` so it repeats while powered on.",
  },
  {
    id: 4,
    topic: "Digital I/O",
    question: "What does the `pinMode()` function do in an Arduino program?",
    options: [
      "Configures a specific pin to behave either as an `INPUT` or an `OUTPUT`",
      "Changes the brightness color of an RGB LED",
      "Erases all previous code from the Arduino",
      "Turns the Arduino power supply on or off",
    ],
    correctAnswer:
      "Configures a specific pin to behave either as an `INPUT` or an `OUTPUT`",
    explanation:
      "Before using a digital pin, `pinMode(pin, mode)` tells the Arduino whether that pin will send signals out (`OUTPUT`) or read signals in (`INPUT`).",
  },
  {
    id: 5,
    topic: "Digital Output",
    question: "What is the purpose of the `digitalWrite()` function?",
    options: [
      "To send a `HIGH` (on) or `LOW` (off) voltage signal to a digital output pin",
      "To read a temperature value from a sensor",
      "To print text messages to the Serial Monitor",
      "To pause the program for a set number of milliseconds",
    ],
    correctAnswer:
      "To send a `HIGH` (on) or `LOW` (off) voltage signal to a digital output pin",
    explanation:
      "For example, `digitalWrite(13, HIGH)` turns an LED connected to pin 13 on by sending voltage, while `LOW` turns it off.",
  },
  {
    id: 6,
    topic: "Digital Input",
    question: "What does the `digitalRead()` function do?",
    options: [
      "Checks whether a digital input pin is currently `HIGH` or `LOW`",
      "Uploads a digital file from your computer to the Arduino",
      "Sets the speed of a DC motor",
      "Saves a number permanently into Arduino memory",
    ],
    correctAnswer:
      "Checks whether a digital input pin is currently `HIGH` or `LOW`",
    explanation:
      "`digitalRead(pin)` inspects a digital input pin—such as one wired to a push button—and returns `HIGH` or `LOW` based on its voltage.",
  },
  {
    id: 7,
    topic: "Digital Signals",
    question: "In Arduino digital signals, what do `HIGH` and `LOW` mean?",
    options: [
      "`HIGH` means voltage is ON (typically 5V or 3.3V), and `LOW` means voltage is OFF (0V / Ground)",
      "`HIGH` means loud volume, and `LOW` means quiet volume",
      "`HIGH` means fast code execution, and `LOW` means slow execution",
      "`HIGH` means positive temperature, and `LOW` means negative temperature",
    ],
    correctAnswer:
      "`HIGH` means voltage is ON (typically 5V or 3.3V), and `LOW` means voltage is OFF (0V / Ground)",
    explanation:
      "Digital pins operate in two states: `HIGH` (logic 1, powered voltage) and `LOW` (logic 0, 0 volts connected to ground).",
  },
  {
    id: 8,
    topic: "Timing",
    question: "What is the purpose of the `delay()` function in an Arduino sketch?",
    options: [
      "It pauses the program for a specified number of milliseconds (e.g., `delay(1000)` waits 1 second)",
      "It repeats the `loop()` function 1,000 times",
      "It lowers the voltage on all digital pins",
      "It slows down the USB upload speed",
    ],
    correctAnswer:
      "It pauses the program for a specified number of milliseconds (e.g., `delay(1000)` waits 1 second)",
    explanation:
      "`delay()` takes a time in milliseconds (1,000 ms = 1 second). Beginners often use it between `digitalWrite()` calls to make an LED blink.",
  },
  {
    id: 9,
    topic: "Components",
    question:
      "What is an LED, and what must you pay attention to when connecting one to an Arduino?",
    options: [
      "A Light Emitting Diode that glows when current flows in one direction from its longer leg (+) to shorter leg (-)",
      "A small speaker that plays digital audio files",
      "A rechargeable battery cell that powers the Arduino",
      "A wireless antenna for Wi-Fi communication",
    ],
    correctAnswer:
      "A Light Emitting Diode that glows when current flows in one direction from its longer leg (+) to shorter leg (-)",
    explanation:
      "LED stands for Light Emitting Diode. Because current only flows one way through a diode, the longer leg (anode, +) connects toward power and the shorter leg (cathode, -) toward ground.",
  },
  {
    id: 10,
    topic: "Circuit Safety",
    question:
      "What does a resistor do when connected in series with an LED in an Arduino circuit?",
    options: [
      "It limits the electric current so the LED and Arduino pin do not burn out",
      "It boosts the Arduino voltage from 5V to 50V",
      "It stores electricity after the Arduino is unplugged",
      "It converts digital code into wireless signals",
    ],
    correctAnswer:
      "It limits the electric current so the LED and Arduino pin do not burn out",
    explanation:
      "Resistors oppose electric current (measured in Ohms). Adding a resistor prevents too much current from flowing through the LED and damaging the circuit.",
  },
  {
    id: 11,
    topic: "Variables",
    question:
      "How do you define an integer variable named `ledPin` with a value of `13` using `int`?",
    options: [
      "`int ledPin = 13;`",
      "`var ledPin := 13`",
      "`integer ledPin(13)`",
      "`pin ledPin = 13;`",
    ],
    correctAnswer: "`int ledPin = 13;`",
    explanation:
      "In Arduino (C/C++), declare a whole-number variable by writing the type `int`, the variable name, `=`, the value, and a semicolon `;`.",
  },
  {
    id: 12,
    topic: "Inputs & Hardware",
    question: "What does a push button do in an Arduino circuit?",
    options: [
      "It acts as a momentary switch that opens or closes an electrical path when pressed",
      "It amplifies electrical voltage sent to a motor",
      "It permanently saves code to the Arduino chip",
      "It measures the brightness of light in the room",
    ],
    correctAnswer:
      "It acts as a momentary switch that opens or closes an electrical path when pressed",
    explanation:
      "Pressing a push button connects its internal contacts, letting current flow or changing the pin voltage so `digitalRead()` can detect the press.",
  },
  {
    id: 13,
    topic: "Prototyping",
    question: "What is a breadboard used for in Arduino projects?",
    options: [
      "Building and testing circuits quickly by plugging in wires and components without soldering",
      "Measuring the temperature of the Arduino processor",
      "Cutting jumper wires to the exact length",
      "Uploading sketches without needing a computer",
    ],
    correctAnswer:
      "Building and testing circuits quickly by plugging in wires and components without soldering",
    explanation:
      "A breadboard contains hidden metal clips under its grid of holes, allowing you to prototype, rearrange, and reuse components without permanent soldering.",
  },
  {
    id: 14,
    topic: "C++ Syntax",
    question:
      "What does the `void` keyword mean before `setup()` and `loop()` in an Arduino sketch?",
    options: [
      "It means the function does not return any value when it finishes",
      "It means the function is empty and will be skipped",
      "It deletes all variables inside the function",
      "It marks the function as disabled",
    ],
    correctAnswer:
      "It means the function does not return any value when it finishes",
    explanation:
      "Functions in C/C++ state what type of data they return. Writing `void` tells the compiler that the function performs actions without sending back a value.",
  },
  {
    id: 15,
    topic: "Program Flow",
    question:
      "Which required Arduino function runs repeatedly in a cycle for as long as the board is powered on?",
    options: ["`loop()`", "`setup()`", "`start()`", "`repeat()`"],
    correctAnswer: "`loop()`",
    explanation:
      "After `setup()` finishes executing once at startup or reset, the Arduino automatically runs `loop()` over and over again until power is removed.",
  },
];
