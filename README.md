# ShirtSz Design Studio

A modern, AI-powered t-shirt design platform built with Next.js, featuring conversational AI assistance and professional design tools.

## 🚀 Features

### Core Functionality
- **AI-Powered Design Assistant**: Chat with Tavi, your AI creative director
- **Dual Design Modes**: 
  - Basic Designer with drag-and-drop functionality
  - Professional Studio powered by Teemill API
- **Real-time Design Tools**: Text, images, shapes, colors, and positioning
- **Professional Mockups**: High-quality t-shirt mockups for design preview
- **Secure Checkout**: Complete e-commerce integration

### Technical Features
- **Modern UI/UX**: Dark theme with glassmorphism effects
- **Responsive Design**: Mobile-first approach
- **Real-time Collaboration**: Daily.co integration for video conversations
- **API Integration**: Tavus AI and Teemill print-on-demand services
- **Type Safety**: Full TypeScript implementation

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS with custom animations
- **AI Integration**: Tavus API for conversational AI
- **Video**: Daily.co for real-time video conversations
- **Design Tools**: Custom canvas implementation with drag-and-drop
- **Print Services**: Teemill API integration
- **Deployment**: Vercel-ready configuration

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/shirtsz-design-with-me.git
   cd shirtsz-design-with-me
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Add your API keys to `.env.local`:
   ```env
   TAVUS_API_KEY=your_tavus_api_key
   TAVUS_PERSONA_ID=your_persona_id
   TEEMILL_USER=your_teemill_user
   TEEMILL_KEY=your_teemill_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design Studio Features

### Basic Designer
- **Drag & Drop Interface**: Intuitive element positioning
- **Text Tools**: Multiple fonts, sizes, and colors
- **Image Upload**: Support for various image formats
- **Shape Tools**: Circles, rectangles, and custom shapes
- **Real-time Preview**: Live design updates
- **Export Functionality**: Save designs for production

### Professional Studio
- **Teemill Integration**: Professional print-on-demand services
- **Customer Management**: Complete order processing
- **API Connectivity**: Secure server-side API handling
- **Order Tracking**: Real-time order status updates

## 🤖 AI Assistant (Tavi)

- **Conversational Design**: Natural language design requests
- **Creative Guidance**: Professional design recommendations
- **Real-time Collaboration**: Video-based design sessions
- **Context Awareness**: Understands design preferences and requirements

## 📱 Pages & Navigation

- **Home**: Main landing page with design studio access
- **Products**: Showcase of available t-shirt types and features
- **About**: Company information and AI technology details
- **Contact**: Contact form and support information
- **Checkout**: Secure order processing and payment

## 🔧 API Endpoints

### Conversation API (`/api/conversation`)
- Creates Tavus AI conversation sessions
- Manages Daily.co video integration
- Handles AI assistant interactions

### Teemill API (`/api/teemill`)
- Secure proxy for Teemill print services
- Order creation and management
- Product catalog integration

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on every push

### Manual Deployment
```bash
npm run build
npm start
```

## 🔒 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `TAVUS_API_KEY` | Tavus AI API key | Yes |
| `TAVUS_PERSONA_ID` | Tavus persona identifier | Yes |
| `TEEMILL_USER` | Teemill API username | Optional |
| `TEEMILL_KEY` | Teemill API key | Optional |

## 📄 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── conversation/  # Tavus AI integration
│   │   └── teemill/      # Teemill API proxy
│   ├── checkout/         # Checkout page
│   ├── products/         # Products showcase
│   ├── about/            # About page
│   ├── contact/          # Contact page
│   └── page.tsx          # Home page
├── components/           # React components
│   ├── TShirtDesigner.tsx    # Basic design tool
│   └── TeemillDesigner.tsx   # Professional studio
└── lib/                  # Utility functions
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tavus](https://tavus.io/) for AI conversation technology
- [Daily.co](https://daily.co/) for video infrastructure
- [Teemill](https://teemill.com/) for print-on-demand services
- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for beautiful styling

## 📞 Support

For support, email support@shirtsz.com or join our Discord community.

---

**Built with ❤️ by the ShirtSz team**