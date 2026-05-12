const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

    // Rectangle
    ctx.fillStyle = "skyblue";
    ctx.fillRect(50, 50, 200, 120);

    // Circle
    ctx.beginPath();
    ctx.arc(400, 120, 60, 0, Math.PI * 2);
    ctx.fillStyle = "tomato";
    ctx.fill();

    // Triangle
    ctx.beginPath();
    ctx.moveTo(550, 250);
    ctx.lineTo(650, 350);
    ctx.lineTo(450, 350);
    ctx.closePath();

    ctx.fillStyle = "limegreen";
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.moveTo(50, 300);
    ctx.lineTo(250, 350);

    ctx.strokeStyle = "purple";
    ctx.lineWidth = 5;
    ctx.stroke();

    // Text
    ctx.font = "30px Arial";
    ctx.fillStyle = "black";
    ctx.fillText("Canvas Demo", 240, 40);
