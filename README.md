# Ex07 Smiley Drawing using HTML5 Canvas
## Date:
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM



## OUTPUT



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.

## Implementation in this repository

The app is built with Django and the HTML5 Canvas API. The `canvasapp` page includes pen, line, rectangle, and circle drawing tools, color and brush controls, undo/clear actions, and PNG export.

### Run locally

```powershell
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Open `http://127.0.0.1:8000/`. Django Admin is available at `/admin/`.

For deployment, set a private `DJANGO_SECRET_KEY` environment variable and configure `DEBUG` and `ALLOWED_HOSTS` for the hosting environment.
