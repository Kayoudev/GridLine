# GRIDLINE

**Motorsport Race Control & Data Platform**

GRIDLINE is a web-based motorsport control dashboard
inspired by Formula 1 pit wall and race control systems.

## Tech Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS

### Backend
- Python
- FastAPI

### Data
- OpenF1 API
- FastF1

## Project Structure

- frontend/ : React application
- backend/ : FastAPI application

## Development

### Backend

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload