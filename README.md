# Organizetube - YouTube Course Organizer

## Overview
Organizetube is a YouTube course organizer that helps users track their study progress through playlists of educational videos. This version includes:

## Key Features
- Mobile-friendly responsive design with hamburger menu
- Per-playlist video management (add/delete videos)
- Playlist resync functionality to handle YouTube API changes
- Single video import functionality
- Proper lesson tracking and progress calculation
- TypeScript type safety with full type definitions

## Technical Implementation

### Core Components

#### 1. Mobile Navigation
- Fixed sticky header with dropdown hamburger menu
- Mobile-first navigation with dropdown menu
- Consistent navigation across all views

#### 2. Course Detail View Enhancements
- Added video management functionality:
  - Add single video via YouTube link
  - Delete individual lessons
  - Resync playlist to fetch new videos
- Enhanced progress tracking with proper lesson status indicators

#### 3. Library Management
- Added `addSingleLessonToCourse` function for single video insertion
- Added `deleteLesson` function for video removal
- Added `addLessonsToCourse` for batch video insertion
- Enhanced `saveImportedCourse` to handle playlist imports properly

#### 4. TypeScript Improvements
- Fixed all type errors
- Added proper TypeScript interfaces
- Ensured type safety across all components

## Usage Instructions

### Adding Videos
1. **Single Video**: Click "Add video" button, paste YouTube URL
2. **Playlist**: Click "Sync playlist" button to refresh content
3. **Course Management**: Use delete course button to remove entire course

### Navigation
- Desktop: Standard navigation menu
- Mobile: Hamburger menu with dropdown navigation
- All views: Consistent navigation pattern

## Development Notes

### Dependencies
- Supabase for database operations
- Lucide React for icons
- Vite for build system
- TypeScript for type safety

### API Endpoints
- `/supabase/functions/import-youtube`: Handles video/playlist imports
- YouTube API integration for video metadata extraction

## Future Improvements
- Add authentication system
- Implement real-time progress tracking
- Add video duration calculations
- Add user authentication
- Add export/import functionality