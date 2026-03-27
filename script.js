const robotParts = [
  document.getElementById('robot'),
  document.getElementById('leftArm'),
  document.getElementById('rightArm'),
  document.getElementById('leftLeg'),
  document.getElementById('rightLeg')
];

let dancing = false;

document.getElementById('danceBtn').addEventListener('click', () => {
  dancing = !dancing;
  robotParts.forEach(part => {
    if (dancing) part.classList.add('dancing');
    else part.classList.remove('dancing');
  });
  document.getElementById('danceBtn').innerText = dancing ? "Stop Dancing" : "Start Dancing";
});