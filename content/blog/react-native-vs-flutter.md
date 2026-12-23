I’d give a team comparing React Native and Flutter two phones, a short route and a very ordinary interruption. Lock the driver’s phone halfway through the journey. When the rider checks the map a minute later, what do they see?

That test gets you into the parts of a ride sharing app that a polished demo can skip. You have to explain how location reaches the server, what the app can do in the background and how the other phone distinguishes a stationary vehicle from an old reading.

I work on [Arohon’s rider and driver apps](/projects/arohon) in Bangladesh. We use React Native and Expo, with Kotlin for native Android features. I can explain why that combination fits my work. The comparison below is a test plan you can run with either framework. I haven’t run a controlled benchmark of the two.

## React Native vs Flutter at a glance

React Native lets a React team build mobile interfaces in JavaScript or TypeScript. Flutter uses Dart and its own widget system. Both give you ways to reach platform-specific functionality. The practical question for a small team is how far it can get with the available libraries and who will handle the parts that need native work.

| Decision | React Native | Flutter |
| --- | --- | --- |
| Existing skills | Check React and TypeScript experience. | Check Dart and Flutter experience. |
| Map integration | Prototype with the React Native library you intend to use. | Prototype with the relevant Flutter plugin. |
| Missing native feature | Evaluate a native module or Expo module. | Evaluate a plugin or platform channel. |
| Release work | Test the actual Android and iOS builds. | Test the actual Android and iOS builds. |

If your product depends on a particular map provider or locally supplied SDK, verify that integration first. A single feature you can’t support could outweigh every advantage in a language comparison. Ask a developer to show the provider running on your lowest-spec test phone before you commit.

## Build the same thin route in both apps

Choose a trip you can repeat. Use a starting point, a destination, two vehicle types and a fixed sample fare. A teammate can play the driver. You don’t need matching, payment or real customer data for this exercise.

On the rider phone, let someone place a pin, move the map a little and confirm the pickup. On the driver phone, display the request and accept it. Send a handful of test locations from the second device and draw the most recent one on the first.

Keep the backend and sample route constant across both versions. Use the same map provider if possible. If the integrations force you to use different providers, record that difference. A slow map tile or a delayed event from the server can easily be blamed on the wrong framework.

Make a screen recording of each run and keep a simple event log. Mark the time the driver accepted, the time the server acknowledged the event and the time the rider saw it. A large gap between two of those timestamps gives you a place to start looking.

## What happens when the phone goes into a pocket?

Ask the tester to switch to a call, lock the screen and come back. Record what happens to the most recent location and the trip state. Then repeat with power saving enabled. Use the permission settings a real person might choose, including a run with location access denied.

React Native’s [AppState API](https://reactnative.dev/docs/appstate) lets an app observe changes in its activity state. That’s useful when deciding to refresh a trip after someone returns. It doesn’t by itself keep location updates running in the background. The [Expo Location documentation](https://docs.expo.dev/versions/latest/sdk/location/) covers platform permissions, background tasks and limitations you need to check against your build.

On the Flutter side, check the selected plugin’s behavior on each operating system. If a requirement falls outside the plugin, the [Flutter platform channels guide](https://docs.flutter.dev/platform-integration/platform-channels) explains how Dart code can communicate with native code. Put the time to implement and maintain that bridge in the estimate.

A useful map shows how fresh a reading is. Imagine a marker stopped near the entrance to a shopping center. “Updated 3 minutes ago” tells a waiting rider something the position alone can’t. Decide when to stop animating a vehicle that hasn’t sent a new location.

## Test the pickup location with a real landmark

In Dhaka, a person might describe a pickup as the gate beside a market or the side of a road opposite a bus stop. A dot near the center of the road can leave the driver and rider on different sides. Even a technically accurate location may need a short written hint.

Try a long Bangla landmark name and an English address on the same screen. Increase text size. Check whether the bottom sheet covers the selected pin, whether the keyboard hides the confirmation button and whether someone can still correct the address after requesting a fare.

This is where I’d bring a designer into the comparison. Let a person who didn’t write the code move the pin and describe the result. If both builds produce the same confusion, change the interaction before spending time on rendering performance.

## Measure the release build

Use physical devices and record their models, operating systems and app versions. Start each run from a comparable state. Separate opening a map for the first time from returning to one that already has tiles cached. Repeat the route enough times to spot an unusual run.

I’d keep a sheet with the time to a usable map, the delay between driver acceptance and rider confirmation, the number of stale readings, and any moments when the interface stopped responding to gestures. Add the engineering hours needed to produce and install the build. A founder will eventually pay for that time on every release.

Try a reconnect as well. Turn off the rider’s connection, accept on the driver’s phone and then reconnect. That’s the same problem I use in my [product engineering interview](/blog/product-engineer-bangladesh). Whether your team writes Dart or TypeScript, the rider needs an unambiguous answer about the booking.

## Which would I choose?

For my own work, React Native lets me use TypeScript across mobile apps and the Next.js tools I build for support. Familiarity helps when I have to trace one trip across those surfaces. Native Android work still needs someone who understands Kotlin and the device lifecycle.

For a team already comfortable with Dart, with a proven map plugin and a dependable release process, I’d need a concrete failure in that route test to justify switching away from Flutter. The same standard should apply in the other direction.

Write the decision down with the evidence. Include the one integration most likely to need attention and the person responsible for it. Take that estimate into your [mobile app budget](/blog/app-development-cost-bangladesh). That gives you a choice you can revisit when the next feature comes along.
