# Online Flower Store
A static web application for flower retail, developed as part of the ISYS3001 course assessment. This project demonstrates front-end development with configuration management practices using Git and GitHub.

## Project Overview
- **Purpose**: To create a user-friendly online platform for browsing, searching, and simulating purchases of flower bouquets.
- **Deployment**: Hosted on GitHub Pages: [https://shygirljiang.github.io/online-flower-store/](https://shygirljiang.github.io/online-flower-store/)
- **Repository**: [https://github.com/ShygirlJiang/online-flower-store/](https://github.com/ShygirlJiang/online-flower-store/)

## Core Features
1. **Product Display**: Showcase flower bouquets with details (name, price, description, image).
2. **Search Functionality**: Filter products by keywords in names or descriptions.
3. **Shopping Cart Simulation**: Add products to cart and store data in local storage.
4. **Order Page**: Display simulated order history (static demo).

## Technology Stack
- **Front-end**: HTML5, CSS3, JavaScript (ES6+)
- **Framework**: Bootstrap 5 (for responsive design)
- **Version Control**: Git & GitHub
- **Deployment**: GitHub Pages

## File Structureonline-flower-store/
├── css/

│   └── style.css          # Global styles and responsive layouts

├── js/

│   ├── script.js          # Core logic (product rendering, search, cart)

│   └── orders.js          # Order page functionality

├── pages/

│   └── orders.html        # Order history page

├── index.html             # Homepage with product list and search bar

├── cart.html              # Shopping cart page

├── README.md              # Project documentation

└── .gitignore             # Ignored files (node_modules, IDE configs)

## Configuration Management Practices
- **Branch Strategy**: 
  - `main`: Production-ready code (deployed to GitHub Pages)
  - `dev`: Integration branch for tested features
  - `feature/*`: Development branches for new functions (e.g., `feature/search`)
- **Commit Convention**: 
  - `feat: [description]` for new features
  - `fix: [description]` for bug fixes
  - `merge: [source] into [target]` for branch merges
- **Deployment Pipeline**: Automatic deployment to GitHub Pages when changes are merged to `main`.

## Local Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/ShygirlJiang/online-flower-store.git
   ```
2. Open `index.html` in a web browser (Chrome, Firefox recommended).
3. For development, use VS Code with "Live Server" extension for real-time updates.

## License
This project is for educational purposes only, part of the ISYS3001 assessment at Southern Cross University.
    
