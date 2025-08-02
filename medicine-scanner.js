const mockMedicineDatabase = {
    "MED123": {  },
  
  };
  
  const userIssue = "Pain";
  
  function checkMedicine(code) {
  }
  
  const scanner = new Html5Qrcode("reader");
  scanner.start(
    { facingMode: "environment" },
    {
      fps: 10,
      qrbox: { width: 250, height: 250 }
    },
    (decodedText, decodedResult) => {
      scanner.stop();
      checkMedicine(decodedText);
    },
    (errorMsg) => {

    }
  ).catch(err => {
    document.getElementById("result").innerText = "Camera error: " + err;
  });
  