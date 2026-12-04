# How to make it for iPhone (you have a Windows PC)
| Route | Needs | Cost | Catch |
|---|---|---|---|
| **Web app on Home Screen (chosen)** | Free web hosting with HTTPS | 0 | No camera barcode scanner in this version; you type the digits |
| Native app, free signing | A Mac with Xcode | 0 | Expires every 7 days, rebuild ([[S Apple signing]]) |
| Native app via cloud build (Expo) | Paid Apple Developer Program | 99 USD/year | More setup ([[S Apple signing]]) |

## Will iPhone delete my data?
Safari can delete a website's stored data after 7 days of use without visiting it. WebKit says Home Screen web apps are not subject to that cap for their own stored data ([[S WebKit storage]]). Data can still be lost (deleting the icon, clearing data, storage pressure), so **export a backup weekly**.

## Possible later additions
Camera barcode scanning, meals/recipes, copy yesterday, Apple Health (needs a native app).
