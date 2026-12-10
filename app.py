import webview, os, sys; base = getattr(sys, '_MEIPASS', os.path.abspath(".")); webview.create_window("SpaceTour", os.path.join(base, "index.html"), width=1100, height=750); webview.start() 
