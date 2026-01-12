let header, statment, model, canva, video, guess, classA, classB, classC, data, predict;
let classACounter,classBCounter, classCCounter;

let loaded = false;
let predictionActive = false;
var labelA = 'Cheating';
var labelB = 'Not Cheating';
var labelC = 'Scissors';
let discribtion, videoReady;


function setup() {
  canva = createCanvas(350, 300); // Resize the canvas to match the video size
  canva.position((windowWidth - width) / 1.2, (windowHeight - height) / 2);

  video = createCapture(VIDEO);
  video.size(350, 300); // Make the video smaller
  video.hide();

  header = select('.header');
  if (header) {
    header.position(150, 150);
  }

  discribtion = select('.discribtion');
  if (discribtion) {
    discribtion.position(header.x, header.y + header.height + 20);
  }

  model = select('.modelReady');
  if (model) {
    model.position(discribtion.x, discribtion.y + discribtion.height + 20);
  }

  videoReady = select('.videoReady');
  if (videoReady) {
    videoReady.position(model.x, model.y + model.height + 20);
  }


  statment = select('.statment');
  statment.position(videoReady.x, videoReady.y + videoReady.height +20);

  guess = select('#result');
  probability = select('#probability');


  var firstLabel = select('#labelA');
  firstLabel.elt.textContent = labelA;

  classA = select('.classA');
  classA.position(statment.x, statment.y+100);
  classACounter = select('#classACounter');

  classA.mousePressed(() => {
    data = extractor.infer(video);
    classifier.addExample(data, labelA);
    var count = parseInt(classACounter.elt.textContent);
    classACounter.elt.textContent = count + 1;
    });



  var secondLabel = select('#labelB');
  secondLabel.elt.textContent = labelB;

  classB = select('.classB');
  classB.position(classA.x+classA.width+80,classA.y);
  classBCounter = select('#classBCounter');

  classB.mousePressed(() => {
    data = extractor.infer(video);
    classifier.addExample(data, labelB);
    var count = parseInt(classBCounter.elt.textContent);
    classBCounter.elt.textContent = count + 1;
    });



  predict = select('.predict');
  predict.position(classA.x,classA.y+classA.height+50);
  predict.mousePressed(() => {
    predictionActive = true;
    classify();
  });

  stopButton = select('.stop');
  stopButton.position(predict.x + predict.width + 50, predict.y);
  stopButton.mousePressed(() => {
    predictionActive = false;
  });

  startModel();

}

function draw() {
    background(100);
    push();
    translate(width, 0); // Flip the video horizontally
    scale(-1, 1);
    image(video, 0, 0, 350, 300); // Adjust the video size
    pop();
}

let cheatingStartTime = null;
let alertAudio = new Audio('alert.wav');

function checkCheating() {
  const now = Date.now();

  if (cheatingStartTime === null) {
    cheatingStartTime = now;
  }

  if (now - cheatingStartTime >= 5000) {
    alertAudio.play();
    cheatingStartTime = null;
  }
}


async function startModel() {
  extractor = await ml5.featureExtractor('MobileNet');
  loaded = true;
  model.elt.textContent = 'Model is loaded';

  classifier = ml5.KNNClassifier();
  videoReady.elt.textContent = 'Video is ready';
}

function classify() {
  if (predictionActive && classifier.getNumLabels() > 0) {
    data = extractor.infer(video);
    classifier.classify(data, gotResults);
  }
}
