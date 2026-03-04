const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((response) => response.json())
    .then((data) => displayLessons(data.data));
};

const displayLessons = (lessons) => {
  const lessonsContainer = document.getElementById("lessons");
  lessonsContainer.innerHTML = "";

  lessons.forEach((lesson) => {
    const lessonDiv = document.createElement("div");

    lessonDiv.innerHTML = `
        <button id='lesson-btn-${lesson.level_no}' onclick = "loadVocabulary( ${lesson.level_no})" class="lesson-btn btn btn-outline btn-primary">
        <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}
        </button>
        `;
    lessonsContainer.appendChild(lessonDiv);
  });
};

const loadVocabulary = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((response) => response.json())
    .then((files) => {
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      const lessonBtn = document.querySelectorAll(".lesson-btn");
      lessonBtn.forEach((btn) => {
        btn.classList.add("btn-outline");
      });
      // clickBtn.classList.remove("bg-blue-600", "text-white");
      clickBtn.classList.remove("btn-outline");

      // clickBtn.classList.add("bg-blue-800", "text-white");
      console.log(lessonBtn);
      levelWord(files.data);
    });
};

const levelWord = (words) => {
  const wordContainer = document.getElementById("levelcontainer");
  wordContainer.innerHTML = "";
  if (words.length === 0) {
    wordContainer.innerHTML = `
         <div class="col-span-3 space-y-3 p-16 ">
          <img class="mx-auto" src="./assets/alert-error.png" alt="" />
          <p class="text-[#79716B] font-bangla">
            এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
          </p>
          <p class="text-4xl font-medium font-bangla">নেক্সট Lesson এ যান</p>
        </div>
        `;
  }
  words.forEach((word) => {
    const wordDiv = document.createElement("div");

    wordDiv.innerHTML = `
     <div class="space-y-3 shadow-lg p-14">
          <h2 class="font-bold text-3xl">${word.word}</h2>
          <p class="font-medium text-[20px]">Meaning /Pronounciation</p>
          <p class="font-semibold text-3xl text-neutral/70">${word.meaning ? word.meaning : "শব্দ পাওয়া যায়নি "} / ${word.pronunciation} </p>
          <div class="flex justify-between py-10 items-center">
            <button onclick="my_modal_5.showModal()" class="fa-solid fa-circle-info fa-lg btn bg-[#48a7f01c] hover:bg-[#48a7f027] py-6"></button>
           <button class="fa-solid fa-volume-high fa-lg btn bg-[#369ff018] hover:bg-[#48a7f027] py-6"></button>
          </div>
        </div>
    
    `;

    wordContainer.appendChild(wordDiv);
  });
};

loadLessons();
