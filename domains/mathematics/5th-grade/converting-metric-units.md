---
id: converting-metric-units
title: Converting Metric Units
domain: mathematics
course: 5th-grade
prerequisites:
- id: measurement-conversions-metric
  type: hard
- id: multiplying-dividing-by-powers-of-ten
  type: hard
- id: decimal-place-value
  type: hard
- id: mass-grams-kilograms
  type: soft
- id: measurement-conversions-5th
  type: soft
builds-toward: []
tags:
- measurement
- metric
- conversion
- decimals
stage: concrete-operations
status: validated
---
# Converting Metric Units

## Core Idea
Metric units are linked by 10, 100 and 1,000, so you change them by multiplying or dividing by these numbers. A smaller unit gives a larger number: 3.5 kilometers are 3,500 meters. A larger unit gives a smaller number: 425 milliliters are 0.425 liters. First ask which way the number must go, then how many places.

## How It's Best Learned
1. Say the link first. There are 10 millimeters in a centimeter, 100 centimeters in a meter, 1,000 meters in a kilometer, 1,000 grams in a kilogram and 1,000 milliliters in a liter.
2. Ask if the new unit is smaller or larger. A smaller unit gives a larger number.
3. Write the digits in a place chart and move them: 1.2 m times 100 is 120 cm.
4. Fill empty places with zeros: 45 mL is 0.045 L.
5. Over two units, take both links: 1 kilometer is 1,000 × 100 = 100,000 centimeters.
6. Read the labels of packets and bottles at home. Write each amount in the other unit.
7. Check with a real thing. A desk 120 cm wide is 1.2 m, not 12 m.

If you are stuck, draw one large unit and write in it how many small ones it holds.

## Common Misconceptions
- You go the wrong way. 850 cm are not 85,000 m. A meter is larger, so there are fewer of them: 8.5 m.
- You take three zeros every time. 35 mm are 3.5 cm, because only 10 millimeters make a centimeter.
- You lose a zero. 45 mL are 0.045 L, not 0.45 L.
- You count only one link where there are two. From kilometers to millimeters the point moves 6 places.
- You compare the bare numbers. 0.6 m is longer than 54 cm: bring both to centimeters and compare 60 with 54.
- You take 12 or 3, as for feet and yards. Metric links are always 10, 100 or 1,000.

## Questions

```yaml
- question: "Convert 4.7 kilometers to meters."
  type: multiple-choice
  options:
    - "0.0047 m"
    - "47 m"
    - "470 m"
    - "4,700 m"
  answer: 3
  explanation: "1 kilometer = 1,000 meters, so multiply by 1,000. Multiplying by 1,000 moves the decimal point 3 places to the right: 4.7 → 4,700. The answer passes the intuition check: meters are smaller than kilometers, so going from km to m should give a larger number. Option A goes 3 places the wrong way. Option B moves the point 1 place, and Option C 2 places."

- question: "Ben changes 850 centimeters to meters and gets 85,000. What went wrong?"
  type: multiple-choice
  options:
    - "He multiplied by 100 where he should divide"
    - "He moved the point 2 places; it should be 3 places to the right"
    - "He took 100, but only 10 centimeters make a meter"
    - "Nothing; 850 centimeters are 85,000 meters"
  answer: 0
  explanation: "A meter is larger than a centimeter, so there are fewer meters: 850 ÷ 100 is 8.5 m. 85,000 meters would be 85 kilometers."

- question: "Converting a measurement from a smaller unit to a larger unit generally produces a larger number (for example, 500 cm becomes a number larger than 500 when converted to meters)."
  type: true-false
  answer: false
  explanation: "The opposite is true. Converting to a larger unit always produces a smaller number — you need fewer large units to describe the same length. 500 cm = 5 m, and 5 is much smaller than 500. The intuition check 'larger unit → smaller number, smaller unit → larger number' is the built-in sanity check for every metric conversion."

- question: "Multiplying a number by 1,000 and moving its decimal point 3 places to the right describe the exact same mathematical operation."
  type: true-false
  answer: true
  explanation: "Moving the decimal point one place to the right multiplies by 10 (5.0 → 50.0). Moving it 2 places multiplies by 100; 3 places multiplies by 1,000. The decimal-point shift notation is just a shorthand for the underlying place-value arithmetic. This connection is why metric conversions are so straightforward: each prefix step corresponds to exactly one decimal place shift."

- question: "How can you quickly check whether you moved the decimal point in the right direction when converting between metric units?"
  type: short-answer
  answer: "Ask: am I converting to a larger unit or a smaller unit? If larger (e.g., cm → m, g → kg), the number should get smaller — move the decimal left. If smaller (e.g., m → cm, kg → g), the number should get larger — move the decimal right. If your answer violates this — for instance, if you converted to meters and got a bigger number than your centimeter value — you moved the decimal the wrong way."
  explanation: "This direction check is more reliable than trying to remember 'multiply or divide' for each pair of units. It is grounded in a simple physical truth: larger units need fewer of them to cover the same quantity. Any answer that puts more of a larger unit than a smaller unit for the same measurement is automatically wrong."
```

## Explainer

Three things come together here: the names of the units, multiplying and dividing by 10, 100 and 1,000, and the places of a decimal.

The first part of a name tells the size. Kilo means 1,000, centi means a hundredth and milli means a thousandth.

These are the links. 1 kilometer is 1,000 meters. 1 meter is 100 centimeters. 1 centimeter is 10 millimeters. 1 kilogram is 1,000 grams. 1 liter is 1,000 milliliters. 1 gram is 1,000 milligrams, so 1 kilogram is 1,000,000 milligrams.

To change to a smaller unit, multiply. 3.5 kilometers are 3,500 meters. The digits move three places, so the point seems to move to the right.

To change to a larger unit, divide. 425 milliliters are 0.425 liters. The point seems to move to the left.

Over two links, multiply both. From kilometers to centimeters it is 1,000 × 100, which is 100,000.

The full chain has small steps of ten: kilo, hecto, deka, meter, deci, centi, milli. From kilo to centi there are five steps, so five places.

Before you compare or add, bring all amounts to one unit. 1.5 L, 250 mL and 0.4 L are 1,500, 250 and 400 mL, which make 2,150 mL.

Then check: can it be true? A door cannot be 2,000 meters high.
