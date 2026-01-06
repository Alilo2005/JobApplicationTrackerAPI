# 🚀 Job Application Tracker

![Job Application Tracker](image.png)

A sleek, modern job application tracking system built with React, TypeScript, and NestJS. Never lose track of your job applications again!

## ✨ Features

- **Beautiful Dark UI**: Cyberpunk-inspired design with animated particle backgrounds and glowing effects
- **Real-time Tracking**: Track application status from "Applied" to "Offer"
- **Advanced Filtering**: Search by company name, position, and filter by status
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **RESTful API**: Built with NestJS for robust backend functionality
- **TypeScript**: Full type safety across the entire stack
- **Modern Tech Stack**: React 19, Vite, NestJS, and more

## 🛠️ Tech Stack

### Frontend
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **CSS3** - Custom animations and glassmorphism effects
- **JetBrains Mono** - Beautiful monospace font

### Backend
- **NestJS** - Progressive Node.js framework
- **TypeScript** - Full type safety
- **REST API** - Clean, documented endpoints

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Alilo2005/JobApplicationTrackerAPI.git
   cd JobApplicationTrackerAPI
   ```

2. **Install backend dependencies**
   ```bash
   cd job-tracker-api
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Start the backend**
   ```bash
   cd ../job-tracker-api
   npm run start:dev
   ```

5. **Start the frontend** (in a new terminal)
   ```bash
   cd client
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173` to see the application!

## 📱 Usage

### Adding Applications
1. Click the "+ Add Application" button
2. Fill in company name and position
3. Select application status
4. Click "Add Application"

### Managing Applications
- **Search**: Use the search bar to find applications by company or position
- **Filter**: Filter applications by status (Applied, Interviewing, Offer, Rejected)
- **Sort**: Sort by date, company name, or status
- **Delete**: Click the trash icon to remove applications

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/applications` | Get all applications |
| POST | `/applications` | Create new application |
| GET | `/applications/:id` | Get application by ID |
| PATCH | `/applications/:id` | Update application |
| DELETE | `/applications/:id` | Delete application |

### Application Schema
```typescript
interface Application {
  id: number;
  companyName: string;
  position: string;
  status: 'applied' | 'interviewing' | 'offer' | 'rejected';
  dateApplied: string;
}
```

## 🎨 UI/UX Highlights

- **Particle Animation**: Dynamic background particles that respond to user interaction
- **Glassmorphism**: Modern glass-like UI elements with backdrop blur
- **Gradient Animations**: Smooth color transitions and animated gradients
- **Hover Effects**: Interactive elements with smooth transitions
- **Status Badges**: Color-coded status indicators with glow effects
- **Responsive Grid**: Adaptive layout that works on all screen sizes
- **Loading States**: Beautiful animated spinners during data fetching

## 📁 Project Structure

```
JobApplicationTrackerAPI/
├── client/                 # React frontend
│   ├── src/
│   │   ├── App.tsx        # Main application component
│   │   ├── App.css        # Styling with cyberpunk theme
│   │   └── index.css      # Global styles
│   └── package.json
├── job-tracker-api/        # NestJS backend
│   ├── src/
│   │   ├── applications/  # Application module
│   │   └── main.ts        # Application entry point
│   └── package.json
├── api.http               # API testing file
├── image.png              # Project screenshot
└── README.md              # This file
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with ❤️ using modern web technologies
- Inspired by the need for better job application tracking
- Special thanks to the open-source community

---

**Happy job hunting! 🎯**

*Built with cutting-edge web technologies for the modern developer.*
