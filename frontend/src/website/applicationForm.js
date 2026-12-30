export function initApplicationForm() {
  const form = document.getElementById("applyForm");
  if (!form || form.dataset.ready === "1") return;
  form.dataset.ready = "1";

      

      // Drag and drop events
      const dropzone = document.getElementById("dropzone");
      const fileInput = document.getElementById("resume");
      const fileInfo = document.getElementById("fileInfo");
      const fileNameSpan = document.getElementById("fileName");

      fileInput.addEventListener("change", function (e) {
        if (this.files && this.files.length > 0) {
          fileNameSpan.textContent = this.files[0].name;
          fileInfo.style.display = "block";
        } else {
          fileInfo.style.display = "none";
        }
      });

      dropzone.addEventListener("dragover", function (e) {
        e.preventDefault();
        this.classList.add("dragover");
      });

      dropzone.addEventListener("dragleave", function () {
        this.classList.remove("dragover");
      });

      dropzone.addEventListener("drop", function (e) {
        e.preventDefault();
        this.classList.remove("dragover");
        if (e.dataTransfer.files.length > 0) {
          fileInput.files = e.dataTransfer.files;
          fileNameSpan.textContent = e.dataTransfer.files[0].name;
          fileInfo.style.display = "block";
        }
      });

      // Phone number input restriction (allow only digits)
      const phoneInput = document.getElementById("phoneNum");
      if (phoneInput) {
        phoneInput.addEventListener("input", function (e) {
          this.value = this.value.replace(/[^0-9]/g, "");
        });
      }

      // Custom Dropdown Logic
      const selectContainer = document.querySelector(
        ".careers-page-apply-custom-select-container",
      );
      if (selectContainer) {
        const trigger = selectContainer.querySelector(
          ".careers-page-apply-custom-select-trigger",
        );
        const triggerText = trigger.querySelector("span");
        const hiddenInput = selectContainer.querySelector("#target-role");
        const options = selectContainer.querySelectorAll(
          ".careers-page-apply-custom-options-list li",
        );

        // Toggle dropdown on trigger click
        trigger.addEventListener("click", function (e) {
          e.stopPropagation();
          selectContainer.classList.toggle("active");
        });

        // Function to select option programmatically or manually
        function selectOption(value, text, element) {
          hiddenInput.value = text;
          triggerText.textContent = text;
          selectContainer.classList.add("selected");
          selectContainer.classList.remove("active");

          options.forEach((opt) => opt.classList.remove("selected"));
          if (element) {
            element.classList.add("selected");
          } else {
            // Find option by data-value to highlight it
            const matchedOption = Array.from(options).find(
              (opt) => opt.getAttribute("data-value") === value,
            );
            if (matchedOption) matchedOption.classList.add("selected");
          }
        }

        // Handle option selection
        options.forEach((option) => {
          option.addEventListener("click", function (e) {
            e.stopPropagation();
            const value = this.getAttribute("data-value");
            const text = this.textContent.replace(/\s+/g, ' ').trim();
            selectOption(value, text, this);
          });
        });

        // Close dropdown when clicking outside
        document.addEventListener("click", function () {
          selectContainer.classList.remove("active");
        });

        // Smart Role Pre-selection from URL query param
        const urlParams = new URLSearchParams(window.location.search);
        const roleParam = urlParams.get("role");
        if (roleParam) {
          if (roleParam === "sdr-bda") {
            selectOption(
              "sdr-bda",
              "Sales Development Representative (SDR) / Business Development Associate (BDA)",
            );
          }
        }
      }

      // Google Apps Script AJAX Submission Handler
      const submitBtn = document.getElementById("submit-button");

      form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nameVal = document.getElementById("fullName").value.trim();
        const emailVal = document.getElementById("emailAddr").value.trim();
        const phoneVal = document.getElementById("phoneNum").value.trim();
        const roleVal = document.getElementById("target-role").value;
        const coverVal = document.getElementById("coverLetter").value.trim();
        const fileInput = document.getElementById("resume");
        const file = fileInput.files[0];

        // Validate 10-digit mobile number
        if (!/^[0-9]{10}$/.test(phoneVal)) {
          alert("Please enter a valid 10-digit mobile number.");
          document.getElementById("phoneNum").focus();
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        const submitPayload = (fileData, fileName, fileType) => {
          const payload = {
            name: nameVal,
            email: emailVal,
            phone: phoneVal,
            role: roleVal,
            cover_letter: coverVal,
            fileData: fileData,
            fileName: fileName,
            fileMimeType: fileType,
          };

          fetch(
            "https://script.google.com/macros/s/AKfycbyV47O7yqgIo0JuhBewpXaZTgAZwId3Xqn2jxTUS1466nYFOyKiqpyuqvEMmoOK9dXQxQ/exec",
            {
              method: "POST",
              mode: "no-cors",
              headers: {
                "Content-Type": "text/plain",
              },
              body: JSON.stringify(payload),
            },
          )
            .then((response) => {
              // Note: with no-cors mode, the response is opaque (status 0), but the request goes through successfully.
              // Show premium success modal
              const successModal = document.getElementById("successModal");
              successModal.style.display = "flex";
              setTimeout(() => successModal.classList.add("active"), 10);

              form.reset();
              fileInfo.style.display = "none";
              if (selectContainer) {
                const hiddenInput =
                  selectContainer.querySelector("#target-role");
                const triggerText = selectContainer.querySelector(
                  ".careers-page-apply-custom-select-trigger span",
                );
                const options = selectContainer.querySelectorAll(
                  ".careers-page-apply-custom-options-list li",
                );
                hiddenInput.value = "";
                triggerText.textContent = "Select Role*";
                selectContainer.classList.remove("selected");
                selectContainer.classList.remove("active");
                options.forEach((opt) => opt.classList.remove("selected"));
              }
            })
            .catch((error) => {
              console.error("Error submitting to Google:", error);
              alert("Failed to send your application. Please try again later.");
            })
            .then(() => {
              submitBtn.disabled = false;
              submitBtn.textContent = "Submit Application";
            });
        };

        if (file) {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = function () {
            // Get base64 string excluding metadata prefix
            const base64Data = reader.result.split(",")[1];
            submitPayload(base64Data, file.name, file.type);
          };
          reader.onerror = function (error) {
            console.error("Error reading file:", error);
            submitPayload(null, null, null);
          };
        } else {
          submitPayload(null, null, null);
        }
      });

      // Success Modal Close Events
      const successModalElement = document.getElementById("successModal");
      const closeModalBtn = document.getElementById("closeModalBtn");

      const closeModal = () => {
        successModalElement.classList.remove("active");
        setTimeout(() => {
          successModalElement.style.display = "none";
        }, 300);
      };

      closeModalBtn.addEventListener("click", closeModal);
      successModalElement.addEventListener("click", function (e) {
        if (e.target === successModalElement) {
          closeModal();
        }
      });

      // Dynamic rendering of all 115 client logos from clients.html
      const clientLogos = [
        "ab-carter-logo.webp",
        "abi-group-logo.webp",
        "advaya-logo.webp",
        "agathya-logo.webp",
        "agratha-mega-food-park-logo.webp",
        "ajnh-logo.webp",
        "allovedas-logo.webp",
        "arv-logo.webp",
        "asn-group-logo.webp",
        "audio-planet-logo.webp",
        "avantis-logo.webp",
        "bbs-logo.webp",
        "beamsvilles-logo.webp",
        "bec-logo.webp",
        "bgs-logo.webp",
        "bhoomi-logo.webp",
        "bhutra-logo.webp",
        "bluewaters-logo.webp",
        "bob-technologies-logo.webp",
        "bonbon-logo.webp",
        "brains-logo.webp",
        "bsr-group-logo.webp",
        "cirak-1-logo.webp",
        "cir-q-tech-logo.webp",
        "cocoon-logo.webp",
        "columbiaasia-logo.webp",
        "complus-logo.webp",
        "crossdomain-logo.webp",
        "ctc-logo.webp",
        "ctc-sanjeevini-logo.webp",
        "dimo-castings-logo.webp",
        "divyasree-logo.webp",
        "diys-foundation-logo.webp",
        "dr-shobha-logo.webp",
        "edu-genii-logo.webp",
        "em-logo.webp",
        "esd-logo.webp",
        "first-foot-productions-logo.webp",
        "geeravani-logo.webp",
        "guts-logo.webp",
        "happyness-logo.webp",
        "hcl-logo.webp",
        "herbal-logo.webp",
        "incite-logo.webp",
        "india-incense-sticks-logo.webp",
        "indus-logo.webp",
        "innov-build-logo.webp",
        "iria-logo.webp",
        "isobel-logo.webp",
        "jayashree-logo.webp",
        "jei-logo.webp",
        "joshis-logo-inner.webp",
        "kalinga-foundation-logo.webp",
        "katrasoft-logo.webp",
        "kelsi-logo.webp",
        "kerala-ayurveda-logo.webp",
        "la-marvella-logo.webp",
        "langshott-logo.webp",
        "leterre-logo.webp",
        "little-scholars-logo.webp",
        "lv-logo.webp",
        "madhusilks-logo.webp",
        "mef-logo.webp",
        "melgiri-logo.webp",
        "milkywave-logo.webp",
        "minebea-logo.webp",
        "mythreyi-group-logo.webp",
        "narayani-vidyalaya-logo.webp",
        "nash-logo.webp",
        "niranthara-logo.webp",
        "nova-medical-centers-logo.webp",
        "nyagatare-logo.webp",
        "ohana-logo.webp",
        "omega-hospitals-logo.webp",
        "paskan-design-logo.webp",
        "peedam-logo.webp",
        "polylavis-logo.webp",
        "pragnya-logo.webp",
        "prominent-logo.webp",
        "puravankara-logo.webp",
        "rajas-kabel-logo.webp",
        "ramot-lv-logo.webp",
        "saikoti-baba-logo.webp",
        "samastha-microfinance-logo.webp",
        "samruddhi-logo.webp",
        "sbl-logo.webp",
        "sealtite-logo.webp",
        "sharavanababa-foundation-logo.webp",
        "shree-lakshmi-ivf-logo.webp",
        "shriram-logo.webp",
        "sita-logo.webp",
        "sky-tea-logo.webp",
        "spandana-logo.webp",
        "sri-mayyia-logo.webp",
        "sri-paving-tiling-logo.webp",
        "sripuram-logo.webp",
        "sripuram-store-logo.webp",
        "sri-sugam-logo.webp",
        "sri-venkateshwara-eye-logo.webp",
        "stag-logo.webp",
        "subhsree-logo.webp",
        "swaasthya-logo.webp",
        "techkey-logo.webp",
        "the-gateway-hotel.webp",
        "total-travel-and-leisure-solutions-logo.webp",
        "trigno-engineering-logo.webp",
        "unishire-logo.webp",
        "varna-bhoomi-logo.webp",
        "vidyanjali-logo.webp",
        "vishwam-ventures-logo.webp",
        "vistara-logo.webp",
        "vsf-logo.webp",
        "wipro-logo.webp",
        "ysa-logo.webp",
      ];

      const gridContainer = document.getElementById("clientsGridContainer");
      const dotsContainer = document.getElementById("clientsSliderDots");
      const itemsPerPage = 12;
      const totalPages = Math.ceil(clientLogos.length / itemsPerPage);

      // Render grid pages
      for (let i = 0; i < totalPages; i++) {
        const slide = document.createElement("div");
        slide.className = `clients-grid-slide${i === 0 ? " active" : ""}`;

        const start = i * itemsPerPage;
        const end = Math.min(start + itemsPerPage, clientLogos.length);
        const pageLogos = clientLogos.slice(start, end);

        pageLogos.forEach((logo) => {
          const box = document.createElement("div");
          box.className = "client-logo-box";

          // Nicely formatted title
          const cleanName = logo
            .replace("-logo", "")
            .replace(".webp", "")
            .replace("-", " ");
          const altText =
            cleanName.charAt(0).toUpperCase() + cleanName.slice(1);

          box.innerHTML = `<img src="/static/lumos-in/${logo}" alt="${altText}" />`;
          slide.appendChild(box);
        });

        gridContainer.appendChild(slide);

        // Render dot
        const dot = document.createElement("span");
        dot.className = `dot${i === 0 ? " active" : ""}`;
        dot.addEventListener("click", () => setClientsSlide(i));
        dotsContainer.appendChild(dot);
      }

      let currentClientsSlide = 0;
      const clientSlides = document.querySelectorAll(".clients-grid-slide");
      const clientDots = document.querySelectorAll(".clients-slider-dots .dot");
      let clientsInterval;

      function setClientsSlide(index) {
        if (clientSlides.length === 0) return;
        clientSlides[currentClientsSlide].classList.remove("active");
        clientDots[currentClientsSlide].classList.remove("active");
        currentClientsSlide = index;
        clientSlides[currentClientsSlide].classList.add("active");
        clientDots[currentClientsSlide].classList.add("active");
        resetClientsTimer();
      }

      function nextClientsSlide() {
        const nextIndex = (currentClientsSlide + 1) % clientSlides.length;
        setClientsSlide(nextIndex);
      }

      function resetClientsTimer() {
        clearInterval(clientsInterval);
        clientsInterval = setInterval(nextClientsSlide, 5000);
      }

      if (clientSlides.length > 0) {
        resetClientsTimer();
      }
    
}
