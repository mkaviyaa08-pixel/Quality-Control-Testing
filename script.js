let tests = JSON.parse(localStorage.getItem("tests")) || [];

const form = document.getElementById("testForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let test = {
        product: document.getElementById("product").value,
        serial: document.getElementById("serial").value,
        operator: document.getElementById("operator").value,
        date: document.getElementById("date").value,
        scenario: document.getElementById("scenario").value,
        instrument: document.getElementById("instrument").value,
        measurement: document.getElementById("measurement").value,
        expected: document.getElementById("expected").value,
        result: document.getElementById("result").value,
        remarks: document.getElementById("remarks").value
    };

    tests.push(test);

    localStorage.setItem("tests", JSON.stringify(tests));

    form.reset();

    displayTests();

    alert("Test Record Saved Successfully!");
});

function displayTests() {

    let records = document.getElementById("records");

    records.innerHTML = "";

    let passed = 0;
    let failed = 0;

    tests.forEach(function(test) {

        if (test.result === "PASS") passed++;
        else failed++;

        let row = records.insertRow();

        row.insertCell(0).textContent = test.serial;
        row.insertCell(1).textContent = test.scenario;
        row.insertCell(2).textContent = test.instrument;
        row.insertCell(3).textContent = test.measurement;
        row.insertCell(4).textContent = test.result;
    });

    document.getElementById("total").textContent = tests.length;
    document.getElementById("passed").textContent = passed;
    document.getElementById("failed").textContent = failed;
}

function exportCSV() {

    if (tests.length === 0) {
        alert("No records available!");
        return;
    }

    let csv = "Board ID,Test,Instrument,Measurement,Result\n";

    tests.forEach(function(test) {
        csv += `"${test.serial}","${test.scenario}","${test.instrument}","${test.measurement}","${test.result}"\n`;
    });

    let blob = new Blob([csv], { type: "text/csv" });

    let link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "QC_Test_Records.csv";
    link.click();
}

displayTests();
