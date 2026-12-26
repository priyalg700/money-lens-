# Money Lens

A website that helps students understand and control their spending. It follows payments, shows what they really cost, and stops payments after the monthly limit until a parent approves them with an OTP.

*Web Development mini-project, Bennett University. The project report calls it "Reality Check".*

## The problem

UPI makes paying so easy that an amount like Rs. 500 does not feel real. Most expense apps record spending after the money is gone, and they need the student to type every expense, which students rarely do.

## Features

- **Automatic tracking (simulated):** payments come from a linked UPI account, so nobody types expenses. In this prototype a demo box acts as the UPI payment.
- **Pocket-money view:** every payment is shown as days of pocket money, with a safe amount to spend per day.
- **Before You Buy:** check the impact of a purchase first. Nothing is saved.
- **Parent OTP after the limit:** once spending reaches the monthly budget, each payment is stopped until the parent approves it with an OTP or declines it.
- **Payment history** and a **responsive design** for desktop and mobile.

## Pages

- `index.html`: Home
- `tracker.html`: Tracker (setup, payments, parent approval, Before You Buy, history)
- `compare.html`: Compare with a typical expense app
- `about.html`: About (problem, vision, technologies, team)

## Built with

HTML5, CSS3 and JavaScript.

## How to run

1. Download or clone this repository.
2. Double-click `index.html`.
3. Use the menu to move between the pages.

## Limitations

- UPI payments and the parent's SMS are simulated.
- Data resets when the page is refreshed.
- Only the amount of each payment is tracked.

## Future scope

- Link to the real UPI account with consent and stop payments automatically after the limit.
- Send a real OTP by SMS to the parent's phone.
- Add a database
