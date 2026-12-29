# Embedded Systems Roadmap, reader version

Open `site/index.html` in a browser. No install or build step.

- `site/content.js`: all the text, no markup. Import this into React.
- `site/quiz.js`: the quiz questions, 5 per pillar.
- `site/diagrams.js`: the redrawn SVG diagrams.
- `site/app.js`, `site/style.css`: page layout, reading tools, themes.
- `site/pages/`: scans of the 21 handwritten pages, plus small blurred previews (`lock..`) for the locked ones.
- `site/files/`: the PDF that the Download button gives.

## The $1 checkout is a dummy
- Handwritten pages 1 to 7 are free. $1.00 opens pages 8 to 21 and the PDF download. Change the free pages, price and file in `content.js` under `original`. If you change the number of free pages, the `lock..` previews must cover the locked ones.
- The article text covers the same content and is still free.
- It takes no money and asks for no payment details. "Paying" only sets a flag in that browser.
- "Reset test purchase" in the viewer brings the payment step back, for demos.
- It is not real protection. The scans and the PDF are ordinary files in `site/`, so anyone with the address can open them. Going live needs a payment provider and a server that sends them only after payment.
- Opened by double-click, some browsers show the PDF in a new tab instead of saving it. Through a server it downloads.
- After changing a `.js` or `.css` file, raise `?v=2` in the HTML files, so browsers do not keep the old copy.

## Quiz and search
- The quiz questions are new. They were written from the article text and are not in the handwritten PDF, so PinAndPaper should read them once.
- 4 out of 5 passes and marks the pillar as done. The "Mark this pillar as done" button still works without the quiz.
- Search covers titles, topic text, use cases, trends and companies. It does not read the handwritten scans.

## Page order in the articles
- The original PDF has 22 pages, but pages 6 and 8 are the same scan. Page 6 was also out of order (it belongs after page 7), so it is removed here. The scans and the download both have 21 pages. The original PDF was not changed.
- The circuit symbols are drawn at the end of the RTOS page. They are on the Electronics page here.
- The last page (team names and photos) is only in the viewer, not in an article.
- Small unlabelled drawings (stopwatch, padlock chip, alert shield, eye) were not redrawn.

## Wording changed from the handwriting
Spelling and grammar only, for example: "roapmap", "stratch", "Funtional", "fundametals", "maintable", "Sprit planning", "Boing", "Seimens".
Three changes affect wording a little more:
- "pull standard requests" is now "pull requests"
- "LDO register regulators" is now "LDO regulators"
- "Growing fast in automobile" is now "automotive"

## To check with PinAndPaper before publishing
Figures copied as written. The PDF gives no sources:
- $116 billion market by 2025 (2025 has passed, so this reads as out of date)
- 86% of projects use C; C++ in AUTOSAR at 40%
- Cortex M in over 90% of microcontrollers shipped
- FreeRTOS in over 40% of projects; Zephyr up 300%
- 30% more pay for firmware plus hardware; 40% more for AUTOSAR
- CAN FD up 200%; TDD up 40% a year; AUTOSAR Adaptive up 60% a year
- HIL testing catches 90% of bugs (Bosch example)

Technical statements that look wrong or too broad:
- Networking: the body control module "deploys the airbag". Normally the airbag ECU fires it directly, not over CAN.
- Safety: UN Regulation 155 covers "all new vehicles sold globally". It applies only in countries that adopted it.
- Debugging: Valgrind and AddressSanitizer normally run on a PC build, not on production firmware.
- Methodology: CD is written as "Continuous Development". The usual term is Continuous Delivery or Deployment.
- Safety: IEC 62304 is "used in all FDA approved medical devices". It applies to devices with software.

The PDF has no "Pro Learner covers" section for pillars 2, 4, 6, 7 and 9.
