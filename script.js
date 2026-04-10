[8:07 AM, 4 / 10 / 2026] smartboyknowlove: function onScanSuccess(decodedText) {

    document.getElementById("result").innerText = decodedText;

    if (decodedText.startsWith("http")) {

        window.location.href = decodedText;

    }

}

function onScanFailure(error) {

}

let scanner = new Html5QrcodeScanner(

    "reader",

    { fps: 10, qrbox: 250 }

);

scanner.render(onScanSuccess, onScanFailure);

