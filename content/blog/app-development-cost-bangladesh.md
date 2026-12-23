An example Android delivery app with one customer flow and a small staff dashboard comes to ৳240,000 if it takes 200 hours at ৳1,200 an hour. Add a separate driver app and live location updates, and the estimate changes substantially. The useful question is which hours the first figure actually covers.

I’m using hypothetical figures to show how to calculate a budget in Bangladeshi taka. They don’t represent market rates, a quote from my team or what it cost to build Arohon. Replace the hours and rates with figures from your own proposals.

## Define the smallest service a customer can use

Imagine a laundry business in Dhaka that collects clothes from apartments. A customer selects a pickup window, adds an address and sends a request. A staff member reviews it and calls to confirm. At the end of the day the owner needs a list of tomorrow’s confirmed pickups.

That’s a complete service for a small operation. It also makes a few expensive decisions clear. You can defer live driver tracking. You can keep the first version Android only if your intended customers can use it. You can handle special instructions through a note and leave route planning with the dispatcher.

Before estimating, write out one complete journey from both sides. A simple test is to ask who answers the phone when a customer has entered the wrong building number. If that teammate has no way to find or correct a request, you’ve missed part of the app.

## A sample mobile app development budget in BDT

Here’s a possible breakdown for the laundry example. It assumes the business has branding, a defined service area, a staff member who confirms bookings and someone available to answer questions during development.

| Deliverable | Hours | Example cost |
| --- | --- | --- |
| Map the service and exceptions | 12 | ৳14,400 |
| Design and test a prototype | 26 | ৳31,200 |
| Build the Android customer flow | 54 | ৳64,800 |
| Build the API and store bookings | 38 | ৳45,600 |
| Build the staff dashboard | 32 | ৳38,400 |
| Test devices and fix issues | 26 | ৳31,200 |
| Release, training and handover | 12 | ৳14,400 |
| Total | 200 | ৳240,000 |

<div data-estimate="200"></div>

The estimate assumes a single blended hourly rate. A studio may charge different rates for design, development and testing. Multiply each role’s hours by its own rate and add the results. With fixed-price quotes, ask what you’ll be able to demonstrate at the end of each line.

The 200 hours measure effort. They don’t tell you the launch date. A designer and an engineer might overlap for part of the work. Waiting for sample data, approval or a store review can also extend the calendar without adding the same number of billable hours.

## What costs more than it first appears?

Consider the request “Let customers pick a time.” A simple version displays morning and afternoon as preferences. A staff member confirms the actual time later. A more demanding version has six couriers with different routes, a capacity limit and a rule for how long a customer can hold the last available slot.

Those versions may look nearly identical. To estimate the second one, ask what happens when two customers choose the last slot, a driver becomes unavailable or someone changes their address. Each answer can add work to the customer app, the server, the staff tools and the test plan.

Live location is another example. Showing a marker is a small part of the job. You have to decide how often a device supplies a new position, what happens in the background and how to tell someone the last reading is old. I use a two-phone rehearsal in my [React Native vs Flutter comparison](/blog/react-native-vs-flutter).

### Add one change to the worksheet

Suppose a proposal adds 40 hours for a courier view, 24 hours for status updates and 16 hours to test the extra workflow. That’s 80 additional hours. At the sample rate, the increase is ৳96,000, which brings the combined example to ৳336,000.

Ask whether those hours include an installable driver app or a mobile web page an employee can open from a link. Ask what works when the driver goes offline. These are meaningful differences even if both proposals call the feature a driver dashboard.

## Separate the first release from the first year

Create a second sheet for recurring costs. Include hosting, database storage, maps, messages, monitoring and the people who will deal with incidents. Check the actual suppliers’ current prices and allowances for your expected usage. Keep store fees, taxes and any payment processing terms visible as separate items where they apply.

For a simple message calculation, imagine 600 confirmed pickups a month and two notifications for each. That gives you 1,200 messages before any retries or changes. Multiply by your supplier’s price for the relevant destination and message type. Repeat the calculation for a busy month so you can see which cost grows fastest.

Keep support separate from infrastructure. If a provider offers a monthly retainer, ask whether it covers operating system updates, a change to a third-party service, new features or only defects in the original scope. Find out how to report a booking problem on a holiday.

## What can you remove without breaking the service?

If the budget is tight, look first at the work your team can do manually while demand is uncertain. A dispatcher might call customers instead of sending automated reminders. A printed daily list might serve two couriers better than a second app. You could also start with a [mobile-friendly booking website](/blog/web-developer-bangladesh) to test repeat demand.

I’d protect the parts that let someone recover from mistakes. Customers need a booking reference. Staff need to find that reference and explain the status. Both need a clear difference between a request received and a pickup confirmed. Cut a promotional carousel before you cut the way to correct an address.

## Ask for a demonstration before the final payment

Use a fictional customer on an ordinary phone. Book a pickup, close the app and then change the time from the staff dashboard. Open the app again. Next, try the same journey with the connection interrupted just as the request goes through. Check how many bookings appeared and what the customer can see.

At [Arohon](/projects/arohon) I work on both the mobile experience and the tools our support team uses to review trips. That combination is why I put the staff demonstration in the budget from the beginning. Someone has to help the first customer who calls.

For your own estimate, start with the customer promise, the staff action and the most awkward exception. [Send those three details](/#contact) along with your target devices and you have the beginning of a brief someone can price.
