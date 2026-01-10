import requests
import os

D_ID_API_KEY = os.environ.get("D_ID_API_KEY", "dHJpbmF0aGNhcmVlckBnbWFpbC5jb20:GH7x_wKN2slQ__g2MOq3g")

def generate_nurse_avatar(script_text):
    """Generate AI nurse avatar video from text using D-ID API."""
    url = "https://api.d-id.com/talks"
    
    headers = {
        "Authorization": f"Basic {D_ID_API_KEY}",
        "Content-Type": "application/json"
    }
    
    data = {
        "script": {
            "type": "text",
            "input": script_text,
            "provider": {
                "type": "microsoft",
                "voice_id": "en-US-JennyNeural"
            }
        },
        "source_url": "https://create-images.d-id.com/DefaultAvatar.png"
    }
    
    response = requests.post(url, json=data, headers=headers)
    
    if response.status_code == 201:
        return {"status": "success", "video_url": response.json().get("id")}
    else:
        return {"status": "error", "message": response.text}
