function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN";
  window.speechSynthesis.speak(utterance);
}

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
  manageSpinner(true);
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

    manageSpinner(false);
    return;
  }
  words.forEach((word) => {
    const wordDiv = document.createElement("div");

    wordDiv.innerHTML = `
     <div class="space-y-3 shadow-lg p-14">
          <h2 class="font-bold text-3xl">${word.word}</h2>
          <p class="font-medium text-[20px]">Meaning /Pronounciation</p>
          <p class="font-semibold text-3xl text-neutral/70">${word.meaning ? word.meaning : "শব্দ পাওয়া যায়নি "} / ${word.pronunciation} </p>
          <div class="flex justify-between py-10 items-center">
            <button onclick="loadWordDetails( ${word.id})" class="fa-solid fa-circle-info fa-lg btn bg-[#48a7f01c] hover:bg-[#48a7f027] py-6"></button>
           <button onclick = "pronounceWord('${word.word}')" class="fa-solid fa-volume-high fa-lg btn bg-[#369ff018] hover:bg-[#48a7f027] py-6"></button>
          </div>
        </div>
    
    `;

    wordContainer.appendChild(wordDiv);
    manageSpinner(false);
  });
};

const loadWordDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const response = await fetch(url);
  const details = await response.json();
  displayWord(details.data);
};

const displayWord = (word) => {
  console.log(word);
  const modal = document.getElementById("wordDetail");
  modal.innerHTML = `
   <div class="space-y-4 p-5">
        <h3 class="text-4xl font-bold">
          ${word.word} (<i class="fa-solid fa-microphone-lines"></i> : ${word.pronunciation})
        </h3>
        <h4 class="text-2xl font-semibold">Meaning</h4>
        <p class="text-2xl font-medium">${word.meaning}</p>
        <h4 class="text-2xl font-semibold">Example</h4>
        <p class="text-2xl">${word.sentence}</p>
        <h4 class="text-2xl font-medium">সমার্থক শব্দ গুলো</h4>
        <div class="grid grid-cols-3 gap-5">
          <p class="bg-[#EDF7FF] text-[20px] p-1.5 text-center rounded-lg">
            ${word.synonyms[0]}
          </p>
          <p class="bg-[#EDF7FF] text-[20px] p-1.5 text-center rounded-lg">
           ${word.synonyms[1]}
          </p>
          <p class="bg-[#EDF7FF] text-[20px] p-1.5 text-center rounded-lg">
          ${word.synonyms[2]}
          </p>
        </div>
      </div>
  
  `;
  document.getElementById("word_modal").showModal();
};

const manageSpinner = (status) => {
  const spinner = document.getElementById("spinner");
  const levelContainer = document.getElementById("levelcontainer");

  if (status == true) {
    spinner.classList.remove("hidden");
    levelContainer.classList.add("hidden");
  } else {
    spinner.classList.add("hidden");
    levelContainer.classList.remove("hidden");
  }
};

document.getElementById("searchBtn").addEventListener("click", () => {
  const inputSearch = document.getElementById("input-search");
  const SearchValue = inputSearch.value;
  console.log(SearchValue);
  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((response) => response.json())
    .then((word) => {
      const allWords = word.data;
      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(SearchValue),
      );
      levelWord(filterWords);
    });
});

loadLessons();
