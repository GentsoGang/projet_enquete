async function loadOptions() {
  const crimes = await fetch("/crimes").then(r => r.json());
  const suspects = await fetch("/suspects").then(r => r.json());

  const crimeSelect = document.getElementById("crimeSelect");
  crimes.forEach(c => {
    let opt = document.createElement("option");
    opt.value = c.trim();
    opt.textContent = c.trim();
    crimeSelect.appendChild(opt);
  });

  const suspectSelect = document.getElementById("suspectSelect");
  suspects.forEach(s => {
    let opt = document.createElement("option");
    opt.value = s.trim();
    opt.textContent = s.trim();
    suspectSelect.appendChild(opt);
  });
}

async function fetchGuiltySuspects() {
  const crime = document.getElementById("crimeSelect").value;
  const response = await fetch(`/guilty?crime=${crime}`);
  const guiltySuspects = await response.json();
  if (guiltySuspects.length === 0) {
    document.getElementById("guiltyResult").innerText = `Personne n'est coupable de ${crime}.`;
  } else {
    document.getElementById("guiltyResult").innerText = `Coupables pour ${crime} : ${guiltySuspects.join(", ")}`;
  }
}

async function fetchAssociatedCrime() {
  const suspect = document.getElementById("suspectSelect").value;
  const response = await fetch(`/associatedCrime?suspect=${suspect}`);
  const associatedCrimes = await response.json();
  if (associatedCrimes.length === 0) {
    document.getElementById("crimeResult").innerText = `${suspect} n'est associé à aucun crime.`;
  } else {
    document.getElementById("crimeResult").innerText = `Crimes associés à ${suspect} : ${associatedCrimes.join(", ")}`;
  }
}

window.onload = loadOptions;
