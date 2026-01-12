let extractor,classifier;

function gotResults(error, results) {
  if (error) {
    console.log(error);
  } else if (classifier.getNumLabels() > 0) {
    var label = results.label;
    var prob = results.confidencesByLabel[results.label];

    guess.elt.style = "color: white; font-size:23px;";
    probability.elt.style = "color: white; font-size:23px;";

    guess.elt.textContent = label;
    probability.elt.textContent = (prob * 100).toFixed(2) + "%";

    if (label === 'Cheating') {
      checkCheating();
    }
  }

  classify();
}
