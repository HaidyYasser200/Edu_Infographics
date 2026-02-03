# Infographic Learning App - Project TODO

## Phase 1: Project Setup & Database
- [x] Update database schema with students, stages, games, emotions, assessments tables
- [x] Create tRPC procedures for student management and progress tracking
- [ ] Set up Capacitor configuration for Android APK build
- [x] Configure Arabic fonts and RTL support globally

## Phase 2: UI Structure & Routing
- [x] Create Arabic RTL layout wrapper with proper direction support
- [x] Set up React Router for 10 educational stages
- [x] Create lesson content page template with infographic display
- [x] Create game play page template
- [x] Create student dashboard/progress page
- [x] Implement authentication pages (login/register)
- [x] Add teacher dashboard layout

## Phase 3: Educational Content & Games
- [x] Create 10 stage lesson content with Arabic text and illustrations
- [ ] Implement Game Type 1: توصيل (Matching/Connection)
- [x] Implement Game Type 2: أكمل الفراغ (Fill-in-the-blank)
- [x] Implement Game Type 3: اختيار من متعدد (Multiple choice)
- [ ] Implement Game Type 4: سحب وإفلات (Drag and drop)
- [x] Ensure game type rotation across stages
- [ ] Create quick assessment system for stage progression

## Phase 4: Camera & Emotion Detection
- [ ] Integrate WebCam API for front camera access
- [ ] Load face-api.js models
- [ ] Implement emotion detection (سعيد، محايد، ملل، غضب، حيرة)
- [ ] Set up 30-60 second image capture intervals
- [ ] Store emotion labels only (no raw images) to database
- [ ] Create Arabic privacy notice and camera permission popup
- [ ] Handle camera permission errors gracefully

## Phase 5: Progress Tracking & Database
- [ ] Create database procedures for storing student progress
- [ ] Implement stage completion tracking
- [ ] Store game type and emotion data with timestamps
- [ ] Create assessment completion logic
- [ ] Build progress persistence system
- [ ] Create student profile management

## Phase 6: Analytics Dashboard
- [ ] Create Arabic teacher dashboard with student list
- [ ] Implement Recharts visualizations for progress
- [ ] Create emotion timeline chart
- [ ] Display interaction percentage metrics
- [ ] Create teacher summary report view
- [ ] Add student detail view with emotion patterns

## Phase 7: LLM Integration & Teacher Alerts
- [ ] Integrate LLM for personalized Arabic feedback generation
- [ ] Create feedback based on game performance
- [ ] Generate adaptive learning suggestions
- [ ] Implement teacher email alert system
- [ ] Set up alerts for stage completion
- [ ] Set up alerts for prolonged negative emotions (ملل، غضب)
- [ ] Set up alerts for achievement milestones

## Phase 8: Capacitor & APK Build
- [ ] Install and configure Capacitor
- [ ] Set up Android platform configuration
- [ ] Configure camera plugin permissions
- [ ] Test APK build process
- [ ] Verify camera functionality on Android
- [ ] Test RTL layout on mobile devices

## Phase 9: Testing & Delivery
- [ ] Write vitest tests for game logic
- [ ] Write vitest tests for emotion detection
- [ ] Write vitest tests for progress tracking
- [ ] Test complete user flow from login to stage completion
- [ ] Test emotion detection accuracy
- [ ] Create deployment documentation
- [ ] Create user guide (Arabic)
- [ ] Create teacher guide (Arabic)

## BUG FIXES & IMPROVEMENTS
- [x] Integrate EmotionDetectionWidget into GamePage to enable camera and emotion analysis during gameplay
- [x] Auto-start camera when game begins and record emotions every 45 seconds
- [x] Store emotion data to database after each game session
- [x] Display real-time emotion feedback during gameplay
- [x] Add privacy permission dialog before accessing camera
- [x] Fix face-api.js model loading from CDN

## CRITICAL BUGS TO FIX
- [x] Close camera and stop emotion detection when leaving game page
- [x] Fix stage progression - auto-advance to next stage after successful completion
- [x] Ensure emotion data is recorded with correct student name in database
- [x] Improve mobile responsiveness for all pages and components
- [x] Fix dashboard to show unlocked stages after completion
- [x] Add proper cleanup on component unmount

## EMOTION DETECTION BUGS
- [x] Fix emotion detection - improved logging and expression parsing from face-api.js
- [x] Add studentName field to emotionData table in database schema
- [x] Change emotion detection from continuous (45s interval) to 3 times per stage (on each answer)
- [x] Ensure emotion is captured at the right moment (when user answers question)
