/* Quiz questions, 5 per pillar. Written from the article text, not part of the handwritten PDF.
   Each one: [question, [options], index of the right option, why]. */
window.QUIZ = {
  "programming-language": [
    ["Which language should every firmware engineer know deeply?", ["Python", "C", "Java"], 1, "C is the core language of embedded: pointers, memory management, bit manipulation."],
    ["Where is assembly still essential?", ["Bootloaders and interrupt handlers", "Test reports", "Phone apps"], 0, "It gives low level control of registers and hardware."],
    ["What is Python mostly used for in embedded work?", ["Replacing C inside interrupts", "Running the clock tree", "Scripting and test automation"], 2, "It is also used for build systems and rapid prototyping."],
    ["What is MISRA C?", ["A compiler", "Coding guidelines for safety critical systems", "A type of microcontroller"], 1, "It is used heavily in automotive and medical work."],
    ["Why do queues and linked lists matter in firmware?", ["Task management and buffer handling", "They make the board smaller", "They replace the bootloader"], 0, "An RTOS depends on them to manage tasks and data."]
  ],
  "mcu-architecture": [
    ["What does the NVIC handle?", ["Battery charging", "Interrupts and their priority", "WiFi connections"], 1, "It decides which interrupt runs, and when."],
    ["Which of these are clock sources on a microcontroller?", ["HSE and HSI", "SPI and I2C", "RAM and Flash"], 0, "HSE is the external clock and HSI is the internal one. The PLL then multiplies them."],
    ["What does a bootloader do?", ["Measures temperature", "Draws the schematic", "Loads and verifies firmware at startup"], 2, "That is also why it matters for OTA updates."],
    ["Which peripheral reads an analog temperature sensor?", ["DAC", "ADC", "PWM"], 1, "The ADC turns an analog voltage into a number the firmware can use."],
    ["What can a wrong clock setup cause?", ["Wasted power and timing bugs", "A smaller Flash", "Only a slower compile"], 0, "Every peripheral runs on a clock."]
  ],
  "rtos": [
    ["What protects a resource shared by two tasks?", ["A mutex", "A PWM signal", "A linker file"], 0, "Only one task can hold a mutex at a time."],
    ["What does a watchdog timer do?", ["Speeds up the CPU", "Counts tasks", "Resets the system if the firmware hangs"], 2, "It is a hardware safety net for production systems."],
    ["How should two tasks pass data safely?", ["Through a message queue", "By guessing the timing", "By restarting the board"], 0, "Queues avoid race conditions."],
    ["Which RTOS is backed by the Linux Foundation?", ["VxWorks", "Zephyr", "Windows"], 1, "Zephyr is modern, open source and growing in IoT."],
    ["What are the two basic types of task scheduling?", ["Analog and digital", "Serial and parallel", "Preemptive and cooperative"], 2, "Every RTOS is built on one or both of these."]
  ],
  "electronics": [
    ["Which part switches a motor on and off in a driver circuit?", ["A MOSFET", "A resistor", "An LED"], 0, "Transistors and MOSFETs are used for switching and motor drivers."],
    ["Why do sensor signals need conditioning?", ["They are too colourful", "They are noisy when raw", "They are already digital"], 1, "Amplifiers and filters make them usable for the ADC."],
    ["Which tool shows the shape of a PWM signal?", ["A compiler", "A soldering iron", "An oscilloscope"], 2, "It plots voltage over time, so you can see corruption."],
    ["What does an LDO do?", ["Regulates voltage", "Stores firmware", "Sends CAN messages"], 0, "It gives the circuit a steady supply voltage."],
    ["What should a firmware engineer be able to do with a PCB?", ["Design every layer", "Read the schematic and layout", "Ignore it"], 1, "You do not need to design layouts, but you must read them confidently."]
  ],
  "networking-protocols": [
    ["Which protocol is the backbone of automotive communication?", ["USB", "CAN", "MQTT"], 1, "It is defined in the ISO 11898 standard."],
    ["Which is a low cost, single wire protocol for windows, seats and mirrors?", ["LIN", "SPI", "Ethernet"], 0, "LIN is used for body electronics, where speed matters less."],
    ["Which protocol is lightweight messaging for IoT?", ["I2C", "UART", "MQTT"], 2, "It is used in smart homes, industrial IoT and healthcare monitoring."],
    ["Which one lets many devices share the same bus, like sensors and EEPROMs?", ["I2C", "UART", "PWM"], 0, "I2C stands for Inter Integrated Circuit."],
    ["Which is the simplest serial protocol, often used for debugging?", ["TCP/IP", "UART", "CAN"], 1, "It is also common on GPS and Bluetooth modules."]
  ],
  "debugging-and-testing": [
    ["What is GDB used for?", ["Breakpoints and stack inspection", "Drawing schematics", "Charging batteries"], 0, "GDB is the GNU Debugger."],
    ["What are JTAG and SWD?", ["Coding standards", "Wireless protocols", "Hardware debug interfaces"], 2, "Tools like J-Link and ST-Link connect through them."],
    ["What does HIL testing stand for?", ["High input level", "Hardware in the loop", "Hidden interrupt list"], 1, "Real firmware runs against simulated hardware."],
    ["When is SIL testing useful?", ["Before the hardware is available", "Only after launch", "When the oscilloscope breaks"], 0, "SIL is software in the loop. The algorithm is tested in simulation."],
    ["What do PC-lint, Coverity and Polyspace do?", ["Flash the board", "Measure current", "Find bugs without running the code"], 2, "That is static code analysis."]
  ],
  "software-development-methodology": [
    ["What does Git give a firmware team?", ["Version control", "More RAM", "A faster clock"], 0, "Branching, merging and pull requests all come from it."],
    ["What is AUTOSAR?", ["A car brand", "A software framework for automotive ECUs", "A debugger"], 1, "It stands for Automotive Open System Architecture."],
    ["Which AUTOSAR is meant for ADAS and connected vehicles?", ["Classic", "Basic", "Adaptive"], 2, "Classic AUTOSAR is for traditional ECUs."],
    ["What does CI/CD automate?", ["Building, testing and deploying", "Soldering", "Daily standups"], 0, "Jenkins, GitLab CI and GitHub Actions are common tools."],
    ["Which tool creates documentation from code comments?", ["Jenkins", "Doxygen", "Gerrit"], 1, "It is used to document APIs and modules."]
  ],
  "safety-and-security": [
    ["Which standard covers functional safety in cars?", ["ISO 26262", "IEC 62304", "ISO 11898"], 0, "It uses the ASIL A to ASIL D levels."],
    ["What does secure boot check?", ["The battery level", "The firmware's cryptographic signature", "The screen brightness"], 1, "Firmware that fails the check does not run."],
    ["Why does a FOTA update need rollback?", ["To make it bigger", "To skip the signature", "To return to working firmware if it fails"], 2, "FOTA means firmware over the air."],
    ["What are STRIDE and TARA used for?", ["Finding security threats early", "Measuring voltage", "Scheduling tasks"], 0, "Both are ways to do threat modelling."],
    ["What is an HSM used for?", ["Cooling the CPU", "Storing keys securely", "Reading sensors"], 1, "HSM stands for Hardware Security Module."]
  ],
  "system-integration": [
    ["What do you check first on a new PCB?", ["The power rails", "The mobile app", "The user manual"], 0, "Nothing else can be trusted until the power is right."],
    ["What is a BSP?", ["A type of battery", "A bus protocol", "A Board Support Package"], 2, "It has the drivers and setup needed to run on a new board."],
    ["Why run regression tests before a release?", ["To make the build slower", "To check that new changes did not break old features", "To choose a sensor"], 1, "They are usually automated."],
    ["What must be ready before application code can use a peripheral?", ["A validated driver", "A new PCB", "A press release"], 0, "UART, SPI, I2C and CAN each need one."],
    ["What does real time performance tuning make sure of?", ["The code is short", "The board looks good", "Deadlines are always met"], 2, "You measure task execution times, then optimize them."]
  ]
};
