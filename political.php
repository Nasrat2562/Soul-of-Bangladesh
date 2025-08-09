<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Prime Ministers of Bangladesh (1971 - 2025)</title>
 <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(to right, #e0f7fa, #e8f5e9);
      margin: 0;
      padding: 0;
    }

    header {
      background: linear-gradient(90deg, #00334d, #004d66);
      color: white;
      padding: 25px;
      text-align: center;
      font-size: 2.2rem;
      letter-spacing: 1px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    }

    .container {
      padding: 40px 20px;
      max-width: 1200px;
      margin: auto;
    }

    .pm-card {
      display: flex;
      background: white;
      margin: 25px 0;
      border-radius: 16px;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      transition: transform 0.4s ease, background 0.4s ease, box-shadow 0.4s ease;
      cursor: pointer;
      border-left: 6px solid transparent;
    }

    .pm-card:hover {
      transform: scale(1.03);
      background: linear-gradient(135deg, #f5faff, #e3f2fd);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      border-left: 6px solid #00796b;
    }

    .pm-card img {
      width: 180px;
      height: 220px;
      object-fit: cover;
      transition: transform 0.4s ease, filter 0.3s ease;
    }

    .pm-card:hover img {
      transform: scale(1.05);
      filter: brightness(1.1);
    }

    .pm-info {
      padding: 20px 25px;
      flex: 1;
    }

    .pm-info h2 {
      margin: 0 0 10px;
      font-size: 1.6rem;
      color: #00334d;
    }

    .pm-info p {
      margin: 8px 0;
      line-height: 1.5;
      font-size: 1rem;
      color: #333;
    }

    .party {
      font-weight: bold;
      padding: 6px 12px;
      display: inline-block;
      border-radius: 8px;
      box-shadow: 0 0 5px rgba(0,0,0,0.15);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .pm-card:hover .party {
      transform: scale(1.05);
      box-shadow: 0 0 10px rgba(0,0,0,0.3);
    }

    .AL { background: #2e7d32; color: white; }
    .BNP { background: #b71c1c; color: white; }
    .JP { background: #1565c0; color: white; }
    .IND { background: #616161; color: white; }
    .OTHER { background: #ff8f00; color: white; }
.forms-flex-wrapper {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
  margin: 40px auto;
  max-width: 1000px;
}

@media (max-width: 768px) {
  .forms-flex-wrapper {
    flex-direction: column;
    align-items: center;
  }
}


    .form-box {
      background-color: #fff7e6;
      padding: 30px 25px;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      width: 360px;
    }

    .form-box h2 {
      text-align: center;
      font-size: 1.5rem;
      margin-bottom: 20px;
      color: #5e3c1c;
    }

    .form-box form {
      display: flex;
      flex-direction: column;
    }

    .form-box input,
    .form-box select,
    .form-box textarea,
    .form-box button {
      margin-bottom: 15px;
      padding: 10px;
      border: 1px solid #d9cba3;
      border-radius: 8px;
      font-size: 1rem;
    }

    .form-box button {
      background-color: #d08c60;
      color: white;
      border: none;
      cursor: pointer;
      transition: background-color 0.3s ease;
    }

    .form-box button:hover {
      background-color: #b9754f;
    }

    hr {
      margin: 40px auto;
      width: 90%;
      border: 0;
      border-top: 2px solid #e0d6b0;
    }

    footer {
      background: linear-gradient(90deg, #00334d, #004d66);
      color: white;
      text-align: center;
      padding: 16px;
      font-size: 0.95rem;
      margin-top: 40px;
    }

    }
  </style>

</head>
<body>
  <header>🇧🇩 Prime Ministers of Bangladesh (1971 - 2025)</header>
  <div class="container" id="pm-list"></div>





 
  
  <!-- Wrap both forms inside a flexbox wrapper -->
<div class="forms-flex-wrapper">
  
  <!-- Share Your View Form -->
  <div class="form-box">
    <h2>Share Your View</h2>
    <form action="submit_opinion.php" method="POST">
      <input type="text" name="user_name" placeholder="Your Name" required>
      
      <select name="pm_name" required>
        <option value="">Select Prime Minister</option>
        <option value="Sheikh Mujibur Rahman">Sheikh Mujibur Rahman</option>
        <option value="Sheikh Hasina">Sheikh Hasina</option>
        <option value="Khaleda Zia">Khaleda Zia</option>
      </select>
      
      <textarea name="opinion" rows="4" placeholder="Your opinion..." required></textarea>
      
      <button type="submit">Submit</button>
    </form>
  </div>

  <!-- Voting Poll -->
  <div class="form-box">
    <h2>Vote for the Best PM</h2>
    <form action="vote_pm.php" method="POST">
      <select name="pm_name" required>
        <option value="">Select PM</option>
        <option value="Tajuddin Ahmad">Tajuddin Ahmad</option>
        <option value="Sheikh Mujibur Rahman">Sheikh Mujibur Rahman</option>
        <option value="Muhammad Mansur Ali">Muhammad Mansur Ali</option>
        <option value="Mashiur Rahman">Mashiur Rahman</option>
        <option value="Shah Azizur Rahman">Shah Azizur Rahman</option>
        <option value="Ataur Rahman Khan">Ataur Rahman Khan</option>
        <option value="Mizanur Rahman Chowdhury">Mizanur Rahman Chowdhury</option>
        <option value="Moudud Ahmed">Moudud Ahmed</option>
        <option value="Kazi Zafar Ahmed">Kazi Zafar Ahmed</option>
        <option value="Khaleda Zia">Khaleda Zia</option>
        <option value="Sheikh Hasina">Sheikh Hasina</option>
        <option value="Dr. Muhammad Yunus">Dr. Muhammad Yunus</option>
      </select>

      <button type="submit">Vote</button>
    </form>
  </div>

</div>

<hr>


  <!-- Display Section -->
  <?php include 'shoe_opinions.php'; ?>
  <hr>
  <?php include 'show_poll.php'; ?>





  <footer>
    &copy; 2025 Bangladesh Political History | Developed by Labonno Oishy
  </footer>
  <script>
    const primeMinisters = [
      {
        name: "Tajuddin Ahmad",
        term: "17 April 1971 – 12 January 1972",
        party: "AL",
        partyClass: "AL",
        image: "https://i.ytimg.com/vi/pyrA85S6vyM/maxresdefault.jpg",
        notes: "First PM under Provisional Government",
        achievements: "Led the provisional Mujibnagar Government during the Liberation War.",
        failures: "Had limited international support and faced internal party conflict."
      },
      {
        name: "Sheikh Mujibur Rahman",
        term: "12 January 1972 – 25 January 1975",
        party: "AL",
        partyClass: "AL",
        image: "https://dailyasianage.com/library/1597947233_7.jpg",
        notes: "Father of the Nation, first elected PM",
        achievements: "Established Constitution, rebuilt war-torn nation.",
        failures: "Faced economic crisis and criticism for one-party BaKSAL rule."
      },
      {
        name: "Muhammad Mansur Ali",
        term: "25 January 1975 – 15 August 1975",
        party: "BaKSAL",
        partyClass: "OTHER",
        image: "https://biographybd.com/wp-content/uploads/2017/09/Mansur-Ali.jpg",
        notes: "Brief tenure before coup",
        achievements: "Key member of Mujib's cabinet.",
        failures: "Unable to prevent political unrest leading to his assassination."
      },
      {
        name: "Mashiur Rahman",
        term: "29 June 1978 – 12 March 1979",
        party: "Jagodal / BNP",
        partyClass: "OTHER",
        image: "https://tse3.mm.bing.net/th?id=OIP.g4lLqu_YEOy7A8sf8OBs6QHaEj&pid=Api&P=0&h=220",
        notes: "Senior Minister under Ziaur Rahman",
        achievements: "Helped transition to multiparty politics.",
        failures: "Limited authority, died in office."
      },
      {
        name: "Shah Azizur Rahman",
        term: "15 April 1979 – 24 March 1982",
        party: "BNP",
        partyClass: "BNP",
        image: "https://bangalianaa.com/wp-content/uploads/2020/09/1971_Shah-Azizur-Rahman_FP.jpg",
        notes: "Deposed in coup",
        achievements: "Promoted pro-Islamic foreign policy.",
        failures: "Accused of mismanagement and weak governance."
      },
      {
        name: "Ataur Rahman Khan",
        term: "30 March 1984 – 1 January 1985",
        party: "Janadal",
        partyClass: "OTHER",
        image: "http://en.banglapedia.org/images/e/ec/KhanAtaurRahman.jpg",
        notes: "During Ershad's rule",
        achievements: "Veteran political figure.",
        failures: "Had nominal power under military regime."
      },
      {
        name: "Mizanur Rahman Chowdhury",
        term: "9 July 1986 – 27 March 1988",
        party: "JP",
        partyClass: "JP",
        image: "http://en.banglapedia.org/images/4/4c/ChowdhuryMizanurRahman.jpg",
        notes: "",
        achievements: "Reinforced party structure under Ershad.",
        failures: "Failed to tackle corruption and public dissent."
      },
      {
        name: "Moudud Ahmed",
        term: "27 March 1988 – 12 August 1989",
        party: "JP",
        partyClass: "JP",
        image: "https://www.businessinsiderbd.com/media/imgAll/2020October/en/moudud-ahmed-2103162130.jpg",
        notes: "",
        achievements: "Experienced politician in law reform.",
        failures: "Couldn’t legitimize military rule."
      },
      {
        name: "Kazi Zafar Ahmed",
        term: "12 August 1989 – 6 December 1990",
        party: "JP",
        partyClass: "JP",
        image: "https://alchetron.com/cdn/kazi-zafar-ahmed-470711be-a41a-426f-8adb-af628a65e2c-resize-750.jpeg",
        notes: "Fled after Ershad’s fall",
        achievements: "Influential in JP organizational strength.",
        failures: "Widespread protests against regime."
      },
      {
        name: "Khaleda Zia",
        term: "1991–1996, 2001–2006",
        party: "BNP",
        partyClass: "BNP",
        image: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202003/Khaleda_Zia_0.jpeg",
        notes: "First female PM",
        achievements: "Reintroduced parliamentary democracy.",
        failures: "Political violence and allegations of corruption."
      },
      {
        name: "Sheikh Hasina",
        term: "1996–2001, 2009–2024",
        party: "AL",
        partyClass: "AL",
        image: "https://assets.telegraphindia.com/telegraph/2024/Jan/1704981182_sheikh-hasina-1.jpg",
        notes: "Longest serving PM",
        achievements: "Massive infrastructure, GDP growth, Digital Bangladesh.",
        failures: "Criticism on democracy and press freedom."
      },
      {
        name: "Dr. Muhammad Yunus",
        term: "8 August 2024 – present",
        party: "Independent",
        partyClass: "IND",
        image: "https://i1.wp.com/www.un.org/sustainabledevelopment/wp-content/uploads/2019/01/Yunus-Muhammad.jpg?resize=800%2C800&ssl=1",
        notes: "Interim Govt Chief Adviser",
        achievements: "Nobel laureate, aiming for political neutrality.",
        failures: "Still under evaluation."
      }
    ];

    const container = document.getElementById('pm-list');
    primeMinisters.forEach(pm => {
      const card = document.createElement('div');
      card.className = 'pm-card';
      card.innerHTML = `
        <img src="${pm.image}" alt="${pm.name}">
        <div class="pm-info">
          <h2>${pm.name}</h2>
          <p><strong>Term:</strong> ${pm.term}</p>
          <p><span class="party ${pm.partyClass}">${pm.party}</span></p>
          <p><strong>Notes:</strong> ${pm.notes}</p>
          <p><strong>Achievements:</strong> ${pm.achievements}</p>
          <p><strong>Failures:</strong> ${pm.failures}</p>
        </div>
      `;
      container.appendChild(card);
    });
  </script>
</body>
</html>
