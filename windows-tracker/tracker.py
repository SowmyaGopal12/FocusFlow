import time
import json
import os
from datetime import datetime
import psutil
import win32gui
import win32process
import requests
from threading import Thread
import schedule

class WindowsAppTracker:
    def __init__(self, backend_url="http://localhost:8000"):
        self.backend_url = backend_url
        self.current_app = None
        self.start_time = None
        self.is_tracking = False
        self.check_interval = 2  # Check every 2 seconds
        
    # def get_active_app(self):
    #     """Get the name of the currently active application."""
    #     try:
    #         # Get active window handle
    #         hwnd = win32gui.GetForegroundWindow()
            
    #         # Get process ID from window
    #         _, pid = win32process.GetWindowThreadProcessId(hwnd)
            
    #         # Get process name
    #         process = psutil.Process(pid)
    #         app_name = process.name().replace('.exe', '')
            
    #         # Get window title for more context
    #         window_title = win32gui.GetWindowText(hwnd)
            
    #         return {
    #             'app_name': app_name,
    #             'window_title': window_title[:100] if window_title else app_name,
    #             'process_name': process.name(),
    #             'pid': pid
    #         }
    #     except:
    #         return None
    def get_active_app():
        """Get the name of the currently active application with better UWP app detection."""
        try:
            # Get active window handle
            hwnd = win32gui.GetForegroundWindow()
            
            # Get window title (this is the key for UWP apps)
            window_title = win32gui.GetWindowText(hwnd)
            
            # Get process ID from window
            _, pid = win32process.GetWindowThreadProcessId(hwnd)
            
            # Get process info
            process = psutil.Process(pid)
            process_name = process.name()
            
            # Clean process name
            if process_name.endswith('.exe'):
                process_name = process_name[:-4]
            
            # ===== IMPROVED: Better app name detection =====
            app_name = process_name.lower()
            
            # Special handling for ApplicationFrameHost (UWP apps)
            if app_name == "applicationframehost" and window_title:
                # Use window title for UWP apps
                app_name = window_title.lower()
                
                # Clean up common window titles
                if "camera" in app_name:
                    return "camera"
                elif "calculator" in app_name:
                    return "calculator"
                elif "photos" in app_name:
                    return "photos"
                elif "settings" in app_name:
                    return "settings"
                elif "microsoft store" in app_name:
                    return "microsoft_store"
                elif "weather" in app_name:
                    return "weather"
                elif "mail" in app_name or "outlook" in app_name:
                    return "mail"
                elif "calendar" in app_name:
                    return "calendar"
                elif "alarms" in app_name or "clock" in app_name:
                    return "alarms"
                else:
                    # For other UWP apps, use first meaningful words
                    words = window_title.split()
                    if len(words) > 0:
                        return words[0].lower()
                    else:
                        return "uwp_app"
            
            # Common app mappings
            app_mappings = {
                "chrome": "chrome",
                "msedge": "edge",
                "firefox": "firefox",
                "notepad": "notepad",
                "code": "vscode",
                "devenv": "visual_studio",
                "pycharm": "pycharm",
                "explorer": "file_explorer",
                "winword": "word",
                "excel": "excel",
                "powerpnt": "powerpoint",
                "outlook": "outlook",
                "teams": "teams",
                "whatsapp": "whatsapp",
                "discord": "discord",
                "spotify": "spotify",
                "vlc": "vlc",
                "steam": "steam",
                "epicgameslauncher": "epic_games"
            }
            
            # Return mapped name if available, otherwise process name
            return app_mappings.get(app_name, app_name)
            
        except Exception as e:
            # Debug logging
            # print(f"Debug error: {e}")
            return "system"   

        def send_to_backend(self, app_name, duration):
            """Send usage data to backend."""
            try:
                data = {
                    'app_name': app_name,
                    'duration_seconds': round(duration, 2),
                    'timestamp': datetime.now().isoformat(),
                    'platform': 'windows'
                }
                
                # Send to your existing backend
                response = requests.post(
                    f"{self.backend_url}/api/windows_usage",
                    json=data,
                    timeout=5
                )
                
                if response.status_code == 200:
                    print(f"✅ Sent: {app_name} ({duration:.1f}s)")
                else:
                    # Save offline if backend not reachable
                    self.save_offline(data)
                    print(f"⚠️  Backend error {response.status_code}, saved offline")
                    
            except Exception as e:
                print(f"❌ Network error: {e}")
                self.save_offline({
                    'app_name': app_name,
                    'duration_seconds': round(duration, 2),
                    'timestamp': datetime.now().isoformat()
                })
        
        def save_offline(self, data):
            """Save data locally when offline."""
            offline_file = 'offline_data.json'
            
            # Read existing data
            existing = []
            if os.path.exists(offline_file):
                try:
                    with open(offline_file, 'r') as f:
                        existing = json.load(f)
                except:
                    existing = []
            
            # Add new data
            existing.append(data)
            
            # Save back (keep only last 1000 records)
            if len(existing) > 1000:
                existing = existing[-1000:]
            
            with open(offline_file, 'w') as f:
                json.dump(existing, f, indent=2)
            
            print(f"💾 Saved offline: {data['app_name']}")
        
        def sync_offline_data(self):
            """Sync offline data when connection is restored."""
            offline_file = 'offline_data.json'
            
            if not os.path.exists(offline_file):
                return
            
            try:
                with open(offline_file, 'r') as f:
                    offline_data = json.load(f)
                
                if offline_data:
                    print(f"🔄 Syncing {len(offline_data)} offline records...")
                    
                    response = requests.post(
                        f"{self.backend_url}/api/windows_usage/batch",
                        json={'records': offline_data},
                        timeout=10
                    )
                    
                    if response.status_code == 200:
                        # Clear offline data after successful sync
                        os.remove(offline_file)
                        print("✅ Offline data synced successfully")
                    else:
                        print(f"❌ Sync failed: HTTP {response.status_code}")
                        
            except Exception as e:
                print(f"❌ Sync error: {e}")
        
        def start(self):
            """Start the tracking loop."""
            print("=" * 50)
            print("🚀 WINDOWS APP USAGE TRACKER")
            print("=" * 50)
            print(f"📊 Backend URL: {self.backend_url}")
            print(f"⏱️  Check interval: {self.check_interval} seconds")
            print(f"📁 Data folder: {os.getcwd()}")
            print("🛑 Press Ctrl+C to stop")
            print("=" * 50)
            
            self.is_tracking = True
            last_app = None
            
            # Start offline sync scheduler
            schedule.every(5).minutes.do(self.sync_offline_data)
            
            # Start scheduler in background thread
            scheduler_thread = Thread(target=self.run_scheduler, daemon=True)
            scheduler_thread.start()
            
            # Sync any existing offline data on startup
            self.sync_offline_data()
            
            # Main tracking loop
            try:
                while self.is_tracking:
                    current = self.get_active_app()
                    
                    if current:
                        app_key = current['app_name']
                        
                        # App changed?
                        if app_key != last_app:
                            # Save previous app time
                            if last_app and self.start_time:
                                duration = time.time() - self.start_time
                                if duration > 1:  # Only log if > 1 second
                                    self.send_to_backend(last_app, duration)
                            
                            # Start timing new app
                            last_app = app_key
                            self.start_time = time.time()
                            
                            if app_key not in ["system", "idle", "svchost", "applicationframehost", "dwm", "csrss"]:
                                display_name = app_name.replace('_', ' ').title()
                                print(f"[{datetime.now().strftime('%H:%M:%S')}] → Now using: {display_name}")

                    
                    time.sleep(self.check_interval)
                    
            except KeyboardInterrupt:
                print("\n🛑 Stopping tracker...")
                # Save final app
                if last_app and self.start_time:
                    duration = time.time() - self.start_time
                    self.send_to_backend(last_app, duration)
                    print(f"💾 Saved final session: {last_app} ({duration:.1f}s)")
                
                self.is_tracking = False
                print("👋 Tracker stopped")
        
        def run_scheduler(self):
            """Run the schedule in a separate thread."""
            while self.is_tracking:
                schedule.run_pending()
                time.sleep(1)

if __name__ == "__main__":
    # Ask for backend URL (optional)
    backend_url = input("Enter backend URL [http://localhost:8000]: ").strip()
    if not backend_url:
        backend_url = "http://localhost:8000"
    
    # Create and start tracker
    tracker = WindowsAppTracker(backend_url)
    tracker.start()