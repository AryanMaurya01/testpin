/* All roadmap text lives here. No markup, so it can be imported into React as-is.
   topics: [title, text].  pages: page numbers in the PDF in files/ (the original minus its duplicate page 6).
   figures: keys into diagrams.js, with the PDF page each one was redrawn from. */
window.ROADMAP = {
  title: "Embedded Systems Roadmap",
  tagline: "Master the 9 core pillars of embedded engineering, from your first line of C to your first ECU deployment.",
  // The handwritten document viewer: the first freePages are free. The (test) checkout opens the rest and the PDF download.
  original: { totalPages: 21, freePages: 7, price: "$1.00", file: "files/embedded-systems-roadmap.pdf", fileSize: "13 MB" },
  intro: [
    { heading: "What is an embedded system?", paras: [
      "Hardware and software designed for a specific function.",
      "Unlike general purpose computers, embedded systems are built to do one job and do it properly. Every time." ] },
    { heading: "Why this roadmap exists", paras: [
      "Most embedded engineers learn in isolation. One topic here. One tutorial there. No structure. No direction.",
      "This roadmap changes that. 9 pillars. Every domain covered." ] },
    { heading: "Who this is for", list: [
      "Freshers starting their embedded journey",
      "Mid level engineers stuck at one domain",
      "Senior engineers expanding into new verticals",
      "Leaders building and mentoring teams" ] },
    { heading: "Real world fact", paras: [
      "The global embedded systems market is projected to reach $116 billion by 2025. Every car, medical device, industrial machine and aerospace system runs on embedded firmware written by engineers like you." ] }
  ],
  pillars: [
    {
      slug: "programming-language", title: "Programming Language", short: ["Programming", "Language"], pages: [3, 4],
      intro: "The foundation of everything you build in embedded systems starts here.",
      topics: [
        ["C Language", "The core language of embedded. Every firmware engineer must know C deeply. Pointers, memory management, bit manipulation, structs, function pointers."],
        ["C++", "OOP for embedded. Classes, objects, RTOS abstractions, AUTOSAR components. The industry is moving to C++14 and C++17."],
        ["Assembly", "Low level control of registers and hardware. Essential for bootloaders, interrupt handlers and performance critical sections."],
        ["Python", "Used for scripting, test automation, build systems and rapid prototyping."],
        ["Data Structures and Algorithms", "Linked lists, queues, stacks, trees. Critical for RTOS task management and buffer handling."],
        ["MISRA C and MISRA C++", "Coding guidelines for safety critical embedded systems. Mandatory in automotive and medical domains."]
      ],
      useCase: "A fresher joining an automotive firmware team writes their first CAN driver in C. A senior engineer refactors that driver into a C++ class with clean interfaces for AUTOSAR compatibility. Both need this pillar mastered.",
      trend: "86% of embedded projects still use C as the primary language. But C++ adoption in automotive AUTOSAR projects has grown to 40% in the last 3 years.",
      covers: ["C mastery", "C++ for embedded", "Memory management", "Data structures", "Interview Q&A"],
      figures: [{ key: "codeSymbols", page: 4, caption: "Symbols you will see in every C file" }]
    },
    {
      slug: "mcu-architecture", title: "MCU Architecture", short: ["MCU", "Architecture"], pages: [5, 6],
      intro: "Understanding what is inside your microcontroller is what separates good engineers from great ones.",
      topics: [
        ["Cores and Peripherals", "ARM Cortex M0, M3, M4, M7, M33. Each core has different performance and power profiles for different applications."],
        ["Interrupts and Registers", "NVIC, interrupt priority, register level programming. The heartbeat of every embedded system."],
        ["Memory Map", "Flash, RAM, stack, heap. Knowing where your data lives is critical for debugging and optimization."],
        ["Bootloader Basics", "How the MCU starts up. How firmware is loaded and verified. Essential for OTA updates."],
        ["Clock System", "PLL, HSE, HSI, clock trees. Every peripheral runs on a clock. Getting it wrong wastes power and causes timing bugs."],
        ["GPIO, Timers, ADC, DAC, PWM", "The building blocks of hardware control. Every embedded project uses these."]
      ],
      useCase: "A temperature monitoring system in a medical device uses an STM32 Cortex M4. The engineer configures the ADC to read temperature sensors every 100 ms using a timer interrupt. Without MCU architecture knowledge this task is impossible.",
      trend: "The ARM Cortex M series powers over 90% of embedded microcontrollers shipped globally today."
    },
    {
      slug: "rtos", title: "RTOS", short: ["RTOS"], pages: [6, 7],
      intro: "As embedded systems grow in complexity, a single while loop is not enough. An RTOS makes everything manageable.",
      topics: [
        ["Task Scheduling", "Preemptive and cooperative scheduling. Priority based task management. Every RTOS runs on this foundation."],
        ["Synchronization", "Mutexes, semaphores, binary semaphores. Protecting shared resources between tasks is the most critical RTOS skill."],
        ["Message Queues and IPC", "Inter process communication. Passing data safely between tasks without race conditions."],
        ["FreeRTOS", "The most widely used open source RTOS globally. Used in IoT, medical, industrial and automotive domains."],
        ["Zephyr RTOS", "Modern, open source, Linux Foundation backed. Growing fast in IoT and wearable domains."],
        ["VxWorks", "Commercial RTOS used in aerospace, defence and safety critical systems."],
        ["Watchdog Timer", "Hardware safety net that resets the system if firmware hangs. Non-negotiable in production systems."]
      ],
      useCase: "An IoT gateway device runs 5 tasks simultaneously on FreeRTOS. Task 1 reads sensor data. Task 2 processes it. Task 3 sends it over MQTT. Task 4 handles OTA updates. Task 5 monitors system health. Without an RTOS none of this runs reliably.",
      trend: "FreeRTOS is used in over 40% of all embedded projects globally. Zephyr adoption has grown 300% in the last 2 years, driven by IoT expansion.",
      covers: ["FreeRTOS from scratch", "Task management", "Mutex and semaphore", "Watchdog implementation"],
      figures: [{ key: "taskQueue", page: 6, caption: "Two tasks passing data through one queue" }]
    },
    {
      slug: "electronics", title: "Electronics", short: ["Electronics"], pages: [8, 9],
      intro: "Firmware without electronics knowledge is incomplete. Real embedded engineers read schematics and use lab equipment.",
      topics: [
        ["Circuits and Sensors", "Ohm's law, voltage dividers, pull up and pull down resistors. Understanding sensor interfacing at hardware level."],
        ["Signal Conditioning", "Amplifiers, filters, ADC input conditioning. Raw sensor signals are noisy. Signal conditioning makes them usable."],
        ["Hardware Debugging", "Oscilloscope usage, multimeter measurements, logic analyzer basics. Essential tools for every embedded lab."],
        ["Transistors and MOSFETs", "Switching circuits, motor drivers, power management. Used in every hardware design."],
        ["PCB Reading", "Understanding schematics and PCB layouts. You do not need to design PCB layouts. You must read them confidently."],
        ["Power Systems", "LDO regulators, SMPS, battery management. Every embedded device runs on power. Understanding it prevents hardware failures."]
      ],
      useCase: "A robotics engineer at a drone startup uses an oscilloscope to debug why their PWM signal to a motor ESC is corrupted. Without electronics knowledge they cannot identify the signal integrity issue caused by a missing decoupling capacitor on the PCB.",
      trend: "Engineers who combine firmware and hardware knowledge earn 30% more than pure software embedded engineers in the current job market.",
      figures: [{ key: "circuitSymbols", page: 7, caption: "Common schematic symbols" }]
    },
    {
      slug: "networking-protocols", title: "Networking Protocols", short: ["Networking", "Protocols"], pages: [9, 10, 11],
      intro: "Embedded systems do not work in isolation. They communicate. Mastering protocols is what makes your firmware production ready.",
      topics: [
        ["UART", "Universal Asynchronous Receiver Transmitter. The simplest serial protocol. Used for debugging, GPS modules, Bluetooth modules."],
        ["SPI", "Serial Peripheral Interface. High speed synchronous communication. Used for displays, flash memory, sensors."],
        ["I2C", "Inter Integrated Circuit. Multi device bus. Used for sensors, EEPROMs, RTCs on the same bus."],
        ["CAN Bus", "Controller Area Network. The backbone of automotive communication. Every modern vehicle uses CAN. ISO 11898 standard."],
        ["LIN Bus", "Local Interconnect Network. Low cost single wire protocol for body electronics in automotive. Windows, seats, mirrors."],
        ["TCP/IP and UDP", "Internet protocol stack. Essential for IoT gateways, industrial Ethernet, remote monitoring."],
        ["MQTT", "Lightweight messaging protocol for IoT. Used in smart home, industrial IoT, healthcare monitoring."],
        ["Bluetooth and WiFi", "Wireless connectivity for wearables, IoT sensors, consumer electronics."],
        ["USB", "Universal Serial Bus. Used for device enumeration, firmware flashing, HID devices."]
      ],
      useCase: "A vehicle has 70+ ECUs all communicating over CAN Bus at 500 kbps. The airbag ECU sends a crash detection message over CAN. The body control module receives it and deploys the airbag in under 10 milliseconds. This entire system runs on protocol mastery.",
      trend: "CAN FD adoption in automotive has grown 200% since 2022. Ethernet in vehicles is now standard in AUTOSAR Adaptive projects for ADAS systems.",
      covers: ["UART, SPI, I2C deep dives", "CAN protocol from scratch", "TCP/IP stack for embedded", "Interview Q&A for all protocols"],
      figures: [{ key: "canBus", page: 11, caption: "Two ECUs on a CAN bus, joined by the twisted pair CAN_H and CAN_L" }]
    },
    {
      slug: "debugging-and-testing", title: "Debugging and Testing", short: ["Debugging", "& Testing"], pages: [11, 12],
      intro: "The best firmware engineers are the best debuggers. Finding bugs faster is what makes you invaluable to any team.",
      topics: [
        ["GDB Debugging", "GNU Debugger. Breakpoints, watchpoints, stack inspection. The most powerful firmware debugging tool available."],
        ["JTAG and SWD", "Hardware debug interfaces. Used with debuggers like J-Link, ST-Link, OpenOCD. Essential for production firmware debugging."],
        ["Logic Analyzer", "Visualizing digital signals in real time. Debugging SPI, I2C, UART and CAN communication issues."],
        ["Unit Testing", "Testing individual firmware modules in isolation. Google Test, Unity, CppUTest for embedded. Growing fast in automotive."],
        ["SIL Testing", "Software in the loop. Testing firmware algorithms in simulation before hardware is available."],
        ["HIL Testing", "Hardware in the loop. Testing firmware against simulated hardware. Standard in automotive and aerospace."],
        ["Static Code Analysis", "PC-lint, Coverity, Polyspace. Catching bugs before they reach hardware. Mandatory in safety critical projects."],
        ["Memory Leak Detection", "Valgrind, AddressSanitizer. Preventing heap corruption and stack overflow in production firmware."]
      ],
      useCase: "A Bosch automotive engineer uses HIL testing to validate their ABS braking firmware against 500 simulated road scenarios before a single physical test drive. This saves months of testing time and catches 90% of bugs before hardware integration.",
      trend: "Test Driven Development in embedded is growing 40% year on year in automotive teams following ISO 26262 compliance requirements.",
      figures: [
        { key: "debugTools", page: 12, caption: "The debugging toolkit" },
        { key: "debugLoop", page: 12, caption: "The loop every bug goes through" }
      ]
    },
    {
      slug: "software-development-methodology", title: "Software Development Methodology", short: ["Development", "Methodology"], pages: [13, 14],
      intro: "Professional embedded engineers do not just write code. They build maintainable, scalable, reviewable firmware.",
      topics: [
        ["Git Version Control", "Branching, merging, rebasing, pull requests. Every professional team uses Git. No exceptions."],
        ["Agile and Scrum", "Sprint planning, daily standups, retrospectives. Embedded teams at Bosch, Aptiv and Continental all run agile."],
        ["CI/CD for Embedded", "Continuous Integration and Continuous Development. Automated build, test and deployment pipelines. Jenkins, GitLab CI, GitHub Actions."],
        ["AUTOSAR", "Automotive Open System Architecture. The software framework for all modern automotive ECU development. Classic AUTOSAR for traditional ECUs. Adaptive AUTOSAR for ADAS and connected vehicles."],
        ["MISRA Guidelines", "Coding standards for safety critical embedded software. Mandatory in automotive, medical and aerospace."],
        ["Code Review Best Practices", "Gerrit, GitHub PR reviews. Writing firmware that others can read and maintain."],
        ["Documentation", "Doxygen, Confluence. Documenting APIs, modules and system architecture. Non-negotiable in professional teams."],
        ["CMake and Build Systems", "Managing complex firmware builds across multiple targets and configurations."]
      ],
      useCase: "A Continental firmware team of 20 engineers works on a single AUTOSAR ECU project. They use Git for version control, Jenkins for CI/CD, JIRA for sprint tracking and Gerrit for code reviews. Every line of code goes through 2 peer reviews before merging. This is the standard in the industry.",
      trend: "AUTOSAR Adaptive adoption is growing 60% year on year as vehicles become more software defined. Engineers with AUTOSAR knowledge command 40% higher salaries in the automotive domain.",
      figures: [
        { key: "buildFlow", page: 14, caption: "From source code to a debugged board" },
        { key: "gitBranches", page: 14, caption: "Git branches splitting off from shared history" }
      ]
    },
    {
      slug: "safety-and-security", title: "Safety and Security", short: ["Safety &", "Security"], pages: [14, 15, 16],
      intro: "As embedded systems become more connected, safety and security are no longer optional. They are mandatory.",
      topics: [
        ["ISO 26262", "Functional safety standard for automotive. ASIL A to ASIL D safety integrity levels. Every automotive firmware engineer must understand this."],
        ["IEC 61508", "Functional safety for industrial systems. SIL 1 to SIL 4 safety levels. Used in industrial automation, medical and energy sectors."],
        ["IEC 62304", "Medical device software standard. Class A, B, C software classification. Used in all FDA approved medical devices."],
        ["Secure Boot", "Cryptographic verification of firmware at startup. Prevents unauthorized firmware from running on a device."],
        ["FOTA Updates", "Firmware over the air updates. Rollback mechanisms, update verification, secure delivery. Tesla pioneered this. Now standard across all automotive OEMs."],
        ["Encryption", "AES, RSA, ECC for embedded systems. Protecting sensitive data on constrained devices."],
        ["Threat Modeling", "STRIDE, TARA analysis. Identifying security threats before they reach production."],
        ["Hardware Security Modules", "TPM, HSM for key storage. Used in automotive, IoT and industrial security applications."]
      ],
      useCase: "A Volkswagen ECU gets a FOTA update for its braking system firmware. Before flashing, secure boot verifies the cryptographic signature of the update. If verification fails the update is rejected and the current firmware continues running. This prevents a malicious firmware attack on a vehicle travelling at 120 km/h.",
      trend: "UN Regulation 155 now mandates cybersecurity management for all new vehicles sold globally from July 2024. Every automotive firmware engineer needs security knowledge to stay employed.",
      covers: ["ISO 26262 fundamentals", "Secure boot implementation", "FOTA architecture", "Security threat modelling for embedded"],
      figures: [{ key: "safetyIcons", page: 15, caption: "Safety, security and the key that ties them together" }]
    },
    {
      slug: "system-integration", title: "System Integration", short: ["System", "Integration"], pages: [16, 17, 18],
      intro: "This is where everything comes together. System integration is the final test of your embedded engineering skills.",
      topics: [
        ["Hardware Bring-up", "Powering on a new PCB for the first time. Validating power rails, clock systems, peripheral communication. The most exciting moment in embedded engineering."],
        ["Sensor Interfacing", "Connecting temperature, pressure, accelerometer, gyroscope, camera sensors to MCUs. Calibrating and validating sensor data."],
        ["Driver Validation", "Writing and validating low level hardware drivers. UART driver, SPI driver, I2C driver, CAN driver. Every peripheral needs a validated driver before application code runs."],
        ["Board Support Package", "BSP development for new hardware. Porting RTOS, bootloaders and drivers to a new target."],
        ["Real Time Performance Tuning", "Measuring and optimizing task execution times. Ensuring hard real time deadlines are always met."],
        ["System Level Debugging", "Debugging issues that span multiple hardware modules and firmware layers. The most complex skill in embedded engineering."],
        ["Production Deployment", "Flashing firmware at manufacturing scale. Production test fixtures, functional test automation, firmware version management."],
        ["Regression Testing", "Ensuring new firmware changes do not break existing functionality. Running automated test suites before every release."]
      ],
      useCase: "A Tesla engineer brings up a new ADAS compute platform. Day 1 they validate power rails. Day 2 they bring up the Ethernet switch. Day 3 they validate CAN FD communication with other ECUs. Day 5 they run the first autonomous driving algorithm on the new hardware. This entire process is system integration at its finest.",
      trend: "Model Based Design and automated code generation using MATLAB Simulink is now standard in Tier 1 automotive suppliers for system integration. Engineers who understand both manual firmware and model based approaches are the most valuable in the market today."
    }
  ],
  careers: {
    slug: "where-embedded-engineers-work", title: "Where Embedded Engineers Work Today", pages: [18, 19, 20],
    intro: "Master these 9 pillars and every door opens.",
    sectors: [
      ["Automotive", "ECU firmware. ADAS systems. EV battery management. CAN, LIN, Ethernet. AUTOSAR. ISO 26262.", ["Bosch", "Continental", "Aptiv", "Magna", "ZF", "Tesla", "BMW", "Volkswagen"]],
      ["Aerospace and Defence", "Flight control systems. Avionics firmware. DO-178C standard. RTOS and real time critical systems.", ["Boeing", "Airbus", "Lockheed Martin", "ISRO", "DRDO"]],
      ["IoT and Consumer Electronics", "Smart home devices. Wearables. Industrial IoT gateways. MQTT, WiFi, Bluetooth, Zigbee.", ["Apple", "Samsung", "Qualcomm", "Texas Instruments", "Nordic Semiconductor"]],
      ["Medical Devices", "Patient monitoring systems. Implantable devices. Surgical robots. IEC 62304. FDA regulations.", ["Medtronic", "Philips Healthcare", "Siemens Healthineers", "Abbott"]],
      ["Industrial Automation", "PLCs, SCADA systems, motor controllers, robotics. Modbus, PROFIBUS, EtherCAT protocols.", ["Siemens", "ABB", "Rockwell Automation", "Fanuc"]],
      ["Robotics", "Drone firmware, robotic arm controllers, autonomous mobile robots. ROS, FreeRTOS, sensor fusion.", ["Boston Dynamics", "DJI", "ABB Robotics", "iRobot"]]
    ],
    final: {
      lines: ["C is the language of hardware.", "C++ is the language of scalable firmware.", "Protocols are the language of systems.", "Safety is the language of trust.", "Integration is the language of production."],
      growth: ["More ECUs per vehicle", "More sensors per device", "More protocols per system", "More safety requirements per product"],
      close: ["The embedded engineer who masters all 9 pillars does not just get hired. They get to choose where they work.",
              "All 9 pillars are covered inside the PinAndPaper Pro Learner Module. One module. Thousands of concepts. From freshers to industry leaders. Updated every week."]
    }
  }
};
