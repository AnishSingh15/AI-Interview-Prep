# Interview Prep Chat Application

A full-stack application built with React and Django REST Framework, featuring AI-powered chat functionality using OpenAI's API for interview preparation.

## Project Structure

```
prep/
├── backend/                 # Django REST API
│   ├── chat/               # Chat app with models, views, services
│   ├── .env               # Backend environment variables
│   ├── .env.example       # Environment variables template
│   ├── manage.py          # Django management script
│   ├── requirements.txt   # Python dependencies
│   └── settings.py        # Django configuration
├── frontend/               # React application
│   ├── src/
│   │   ├── components/    # React components
│   │   └── contexts/      # Context API for state management
│   ├── .env               # Frontend environment variables
│   ├── .env.example       # Environment variables template
│   └── package.json       # Node.js dependencies
├── venv/                   # Python virtual environment
├── .gitignore             # Git ignore rules
└── README.md              # Project documentation
```

## Technologies Used

### Backend
- **Django 5.2.5** - Web framework
- **Django REST Framework** - API development
- **OpenAI Python Client** - AI integration
- **python-decouple** - Environment variable management
- **django-cors-headers** - CORS handling

### Frontend
- **React 18** - Frontend framework
- **Axios** - HTTP client for API calls
- **CSS3** - Styling

## Setup Instructions

### Backend Setup
1. Navigate to backend: `cd backend`
2. Activate virtual environment: `source ../venv/bin/activate`
3. Install dependencies: `pip install -r requirements.txt`
4. Copy environment template: `cp .env.example .env`
5. Configure environment variables in `.env` (add your OpenAI API key)
6. Run migrations: `python manage.py migrate`
7. Start server: `python manage.py runserver`

### Frontend Setup
1. Navigate to frontend: `cd frontend`
2. Install dependencies: `npm install`
3. Copy environment template: `cp .env.example .env`
4. Configure API URL in `.env` if needed (defaults to http://localhost:8000)
5. Start development server: `npm start`

## Features
- Real-time chat interface
- OpenAI integration for AI responses
- RESTful API architecture
- CORS-enabled communication
- Environment-based configuration
- Interview preparation focused prompts

## API Endpoints
- `POST /api/chat/` - Send message and get AI response

## Environment Variables

### Backend (.env)
- `SECRET_KEY` - Django secret key
- `DEBUG` - Debug mode (True/False)
- `OPENAI_API_KEY` - OpenAI API key for AI responses
- `USE_MOCK_AI` - Use mock responses instead of OpenAI (True/False)
- `FRONTEND_URL` - Frontend URL for CORS (default: http://localhost:3000)

### Frontend (.env)
- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:8000)
- `REACT_APP_ENV` - Environment name (development/production)
