function generateExcuse() {
  const type = document.getElementById("excuseType").value;
  let excuse = "";

  switch (type) {
    case "health":
      excuse = "I’ve been feeling unwell since morning with a bad headache, so I couldn’t attend.";
      break;
    case "assignment":
      excuse = "My laptop crashed right before submission, and I lost all the files.";
      break;
    case "class":
      excuse = "I missed the class because of a sudden internet outage in my area.";
      break;
    case "interview":
      excuse = "I couldn’t attend the interview due to unexpected traffic and poor network connectivity.";
      break;
    case "train":
      excuse = "I missed my train because it was rescheduled at the last minute without any prior notice.";
      break;
    case "flight":
      excuse = "I missed my flight due to a long security queue and last-minute gate change at the airport.";
      break;
    default:
      excuse = "Something unexpected came up — please try again!";
  }

  document.getElementById("result").textContent = excuse;
}
