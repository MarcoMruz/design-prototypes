const dayButtons = document.querySelectorAll('.day-btn');
    dayButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        dayButtons.forEach(b => {
          b.classList.remove('text-primary', 'font-semibold');
          b.classList.add('text-on-surface-variant');
          b.removeAttribute('aria-current');
          b.querySelector('.day-indicator').classList.add('hidden');
        });
        btn.classList.remove('text-on-surface-variant');
        btn.classList.add('text-primary', 'font-semibold');
        btn.setAttribute('aria-current', 'date');
        btn.querySelector('.day-indicator').classList.remove('hidden');
      });
    });

    const backdrop = document.getElementById('sheet-backdrop');
    const sheet = document.getElementById('bottom-sheet');
    const sheetTitle = document.getElementById('sheet-title');
    const sheetBody = document.getElementById('sheet-body');

    function openSheet(type) {
      if (type === 'plans-sheet') {
        sheetTitle.textContent = 'Plans changed?';
        sheetBody.innerHTML = `
          <button type="button" onclick="closeSheet()" class="w-full min-h-[48px] py-3 text-left text-base text-on-surface hover:text-primary">Eating out tonight</button>
          <button type="button" onclick="closeSheet()" class="w-full min-h-[48px] py-3 text-left text-base text-on-surface hover:text-primary">Skip next prep</button>
          <button type="button" onclick="closeSheet()" class="w-full min-h-[48px] py-3 text-left text-base text-on-surface hover:text-primary">Adjust portions</button>
        `;
      } else if (type === 'frequency-sheet') {
        sheetTitle.textContent = 'Cooking frequency';
        sheetBody.innerHTML = `
          <button type="button" onclick="closeSheet()" class="w-full min-h-[48px] py-3 text-left text-base text-on-surface hover:text-primary">Every day</button>
          <button type="button" onclick="closeSheet()" class="w-full min-h-[48px] py-3 text-left text-base text-primary font-medium">Every 3 days</button>
          <button type="button" onclick="closeSheet()" class="w-full min-h-[48px] py-3 text-left text-base text-on-surface hover:text-primary">Once a week</button>
        `;
      }
      showSheet();
    }

    function openMealMenu(mealName) {
      sheetTitle.textContent = mealName;
      sheetBody.innerHTML = `
        <button type="button" onclick="closeSheet()" class="w-full min-h-[48px] py-3 text-left text-base text-on-surface hover:text-primary">Swap meal</button>
        <button type="button" onclick="closeSheet()" class="w-full min-h-[48px] py-3 text-left text-base text-on-surface hover:text-primary">Mark as prepared</button>
        <button type="button" onclick="closeSheet()" class="w-full min-h-[48px] py-3 text-left text-base text-on-surface-variant hover:text-primary">Skip this meal</button>
      `;
      showSheet();
    }

    function showSheet() {
      backdrop.classList.remove('hidden');
      sheet.classList.remove('hidden');
      requestAnimationFrame(() => {
        backdrop.classList.remove('opacity-0');
        sheet.classList.remove('translate-y-full');
      });
    }

    function closeSheet() {
      backdrop.classList.add('opacity-0');
      sheet.classList.add('translate-y-full');
      setTimeout(() => {
        backdrop.classList.add('hidden');
        sheet.classList.add('hidden');
      }, 200);
    }
