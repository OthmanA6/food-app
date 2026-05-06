# Food Delivery App

A premium, minimalist Food Delivery application built with React Native and Expo. 

## Features

- **Modern UI/UX**: Clean, flat design system using NativeWind (Tailwind CSS)
- **High Performance**: Optimized `FlatList` feeds and smooth navigation
- **Global State Management**: React Context for robust Cart and Authentication handling
- **Custom Typography**: Integration with Google Fonts (`Tajawal`)
- **Responsive Layout**: Designed to look beautiful on all screen sizes

## Tech Stack

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- [React Navigation](https://reactnavigation.org/)

## Project Structure

```text
src/
├── context/       # Global state management (Auth, Cart)
├── navigation/    # App navigators (AuthStack, MainStack, RootNavigator)
├── screens/
│   ├── auth/      # Login screens
│   ├── food/      # Cart and Details screens
│   └── main/      # Home, Menu, Account, and Tabs screens
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Expo CLI

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/food-delivery-app.git
cd "food-delivery-app"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

### Running on Device
- Download the Expo Go app on your iOS or Android device.
- Scan the QR code presented in the terminal or Expo dashboard.

## License

This project is licensed under the MIT License.
