document.addEventListener('DOMContentLoaded', function() {
    let formFields = [];
    let selectedFieldId = null;

    const canvas = document.getElementById('dropCanvas');
    const palette = document.getElementById('fieldPalette');
    const optionsPanel = document.getElementById('fieldOptionsPanel');
    const fieldsPanel = document.getElementById('addFieldsPanel');
    
    const tabAddFields = document.getElementById('tabAddFields');
    const tabFieldOptions = document.getElementById('tabFieldOptions');

    // Default configs for each field type
    const defaultConfigs = {
        text: { label: 'Text Input', placeholder: '', required: false, min: '', max: '', cssClass: '', defaultValue: '' },
        textarea: { label: 'Text Area', placeholder: '', required: false, min: '', max: '', cssClass: '', defaultValue: '' },
        number: { label: 'Number Input', placeholder: '', required: false, min: '', max: '', cssClass: '', defaultValue: '' },
        email: { label: 'Email Input', placeholder: '', required: false, cssClass: '', defaultValue: '' },
        phone: { label: 'Phone Input', placeholder: '', required: false, cssClass: '', defaultValue: '' },
        dropdown: { label: 'Dropdown', required: false, cssClass: '', options: ['Option 1', 'Option 2', 'Option 3'] },
        radio: { label: 'Radio Buttons', required: false, cssClass: '', options: ['Option 1', 'Option 2'] },
        checkbox: { label: 'Checkboxes', required: false, cssClass: '', options: ['Option 1', 'Option 2'] },
        date: { label: 'Date Picker', required: false, cssClass: '' },
        file: { label: 'File Upload', required: false, cssClass: '' },
        title: { label: 'Section Title', cssClass: '' },
        description: { label: 'This is a description text...', cssClass: '' },
        newline: { label: 'New Line' },
        pagebreak: { label: 'Page Break' },
        hidden: { label: 'Hidden Value', defaultValue: '' },
        state: { label: 'State', required: false, cssClass: '' },
        city: { label: 'City', required: false, cssClass: '' },
        statecity: { label: 'State & City', required: false, cssClass: '' }
    };

    // Initialize Sortable for Palette
    Sortable.create(palette, {
        group: {
            name: 'shared',
            pull: 'clone',
            put: false
        },
        animation: 150,
        sort: false,
        ghostClass: 'opacity-50'
    });

    // Initialize Sortable for Canvas
    Sortable.create(canvas, {
        group: 'shared',
        animation: 150,
        handle: '.drag-handle',
        ghostClass: 'bg-blue-50',
        emptyInsertThreshold: 10,
        onAdd: function (evt) {
            // Remove the dropped DOM element (we will re-render via state)
            evt.item.parentNode.removeChild(evt.item);

            const type = evt.item.dataset.type;
            if (!type || !defaultConfigs[type]) return;

            const newField = {
                id: 'field_' + Date.now(),
                type: type,
                ...JSON.parse(JSON.stringify(defaultConfigs[type])) // deep clone default config
            };

            // Insert into the array at the specific dropped index
            formFields.splice(evt.newIndex, 0, newField);
            
            // Select the newly added field
            selectedFieldId = newField.id;
            
            renderFields();
            showOptionsPanel();
            populateOptionsPanel();
        },
        onUpdate: function (evt) {
            // Reorder the array based on drag
            const movedItem = formFields.splice(evt.oldIndex, 1)[0];
            formFields.splice(evt.newIndex, 0, movedItem);
        }
    });

    function renderFields() {
        canvas.innerHTML = '';
        
        if (formFields.length === 0) {
            canvas.innerHTML = `
                <div class="h-full flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 rounded-lg p-12">
                    Drag elements from the right panel to build your form &rarr;
                </div>`;
            return;
        }

        formFields.forEach((field) => {
            // Get the template content
            const tpl = document.getElementById('tpl-' + field.type);
            if (!tpl) return;
            
            const clone = tpl.content.cloneNode(true);
            
            // Apply data bindings to the clone
            applyBindings(clone, field);

            // Create wrapper card
            const card = document.createElement('div');
            card.className = `relative group bg-white p-4 mb-4 rounded-lg border-2 transition-all ${selectedFieldId === field.id ? 'border-blue-500 shadow-md' : 'border-transparent hover:border-gray-200 shadow-sm'}`;
            
            // Action overlay
            const actions = document.createElement('div');
            actions.className = `absolute top-2 right-2 flex space-x-1 ${selectedFieldId === field.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} transition-opacity`;
            
            actions.innerHTML = `
                <button type="button" class="drag-handle cursor-move p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded" title="Move">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8h16M4 16h16"></path></svg>
                </button>
                <button type="button" class="btn-edit p-1.5 text-blue-500 hover:bg-blue-50 rounded" title="Edit">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                </button>
                <button type="button" class="btn-duplicate p-1.5 text-green-500 hover:bg-green-50 rounded" title="Duplicate">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                </button>
                <button type="button" class="btn-delete p-1.5 text-red-500 hover:bg-red-50 rounded" title="Delete">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            `;

            // Attach listeners to actions
            actions.querySelector('.btn-edit').addEventListener('click', () => {
                selectedFieldId = field.id;
                renderFields(); // update border
                showOptionsPanel();
                populateOptionsPanel();
            });
            actions.querySelector('.btn-duplicate').addEventListener('click', () => duplicateField(field.id));
            actions.querySelector('.btn-delete').addEventListener('click', () => deleteField(field.id));

            card.appendChild(actions);
            card.appendChild(clone);
            
            // Allow clicking the whole card to select
            card.addEventListener('click', (e) => {
                if(!e.target.closest('button')) {
                    selectedFieldId = field.id;
                    renderFields();
                    showOptionsPanel();
                    populateOptionsPanel();
                }
            });

            canvas.appendChild(card);
        });
    }

    function applyBindings(element, field) {
        // Find elements with data-bind
        const labelNode = element.querySelector('[data-bind="label"]');
        const inputNode = element.querySelector('[data-bind="input"]');
        const reqNode = element.querySelector('[data-bind="required"]');
        const optionsContainer = element.querySelector('[data-bind="options-container"]');

        if (labelNode && field.label !== undefined) labelNode.textContent = field.label;
        if (inputNode && field.placeholder !== undefined) inputNode.placeholder = field.placeholder;
        if (inputNode && field.defaultValue !== undefined) inputNode.value = field.defaultValue;
        
        if (reqNode) {
            if (field.required) reqNode.classList.remove('hidden');
            else reqNode.classList.add('hidden');
        }

        if (inputNode && field.cssClass) {
            inputNode.className += ' ' + field.cssClass;
        }

        // Handle Options (Radio/Checkbox/Dropdown)
        if (field.options && field.options.length > 0) {
            if (inputNode && field.type === 'dropdown') {
                inputNode.innerHTML = field.options.map(opt => `<option>${opt}</option>`).join('');
            } else if (optionsContainer) {
                const isRadio = field.type === 'radio';
                optionsContainer.innerHTML = field.options.map(opt => `
                    <div class="flex items-center">
                        <input type="${isRadio ? 'radio' : 'checkbox'}" class="h-4 w-4 text-blue-600 border-gray-300 ${!isRadio ? 'rounded' : ''}" disabled>
                        <label class="ml-2 block text-sm text-gray-900">${opt}</label>
                    </div>
                `).join('');
            }
        }
    }

    function duplicateField(id) {
        const index = formFields.findIndex(f => f.id === id);
        if (index > -1) {
            const newField = JSON.parse(JSON.stringify(formFields[index]));
            newField.id = 'field_' + Date.now();
            formFields.splice(index + 1, 0, newField);
            selectedFieldId = newField.id;
            renderFields();
            showOptionsPanel();
            populateOptionsPanel();
        }
    }

    function deleteField(id) {
        formFields = formFields.filter(f => f.id !== id);
        if (selectedFieldId === id) {
            selectedFieldId = null;
            showFieldsPanel();
        }
        renderFields();
    }

    // Tabs switching
    tabAddFields.addEventListener('click', showFieldsPanel);
    tabFieldOptions.addEventListener('click', () => {
        if (selectedFieldId) showOptionsPanel();
    });

    function showFieldsPanel() {
        tabAddFields.classList.add('text-blue-600', 'border-blue-600', 'active');
        tabAddFields.classList.remove('text-gray-500', 'border-transparent');
        tabFieldOptions.classList.remove('text-blue-600', 'border-blue-600', 'active');
        tabFieldOptions.classList.add('text-gray-500', 'border-transparent');
        
        fieldsPanel.classList.remove('hidden');
        optionsPanel.classList.add('hidden');
    }

    function showOptionsPanel() {
        tabFieldOptions.classList.add('text-blue-600', 'border-blue-600', 'active');
        tabFieldOptions.classList.remove('text-gray-500', 'border-transparent');
        tabAddFields.classList.remove('text-blue-600', 'border-blue-600', 'active');
        tabAddFields.classList.add('text-gray-500', 'border-transparent');
        
        optionsPanel.classList.remove('hidden');
        fieldsPanel.classList.add('hidden');
    }

    // Config Panel Logic
    const configInputs = {
        label: document.getElementById('opt_label'),
        placeholder: document.getElementById('opt_placeholder'),
        cssClass: document.getElementById('opt_class'),
        required: document.getElementById('opt_required'),
        defaultValue: document.getElementById('opt_default'),
        min: document.getElementById('opt_min'),
        max: document.getElementById('opt_max'),
    };
    
    // Listeners for config updates
    Object.keys(configInputs).forEach(key => {
        if (configInputs[key]) {
            configInputs[key].addEventListener('input', (e) => {
                if (!selectedFieldId) return;
                const field = formFields.find(f => f.id === selectedFieldId);
                if (field) {
                    field[key] = key === 'required' ? e.target.checked : e.target.value;
                    renderFields();
                }
            });
        }
    });

    function populateOptionsPanel() {
        if (!selectedFieldId) return;
        const field = formFields.find(f => f.id === selectedFieldId);
        if (!field) return;

        // Toggle visibility based on field type
        const showPlaceholder = ['text', 'textarea', 'number', 'email', 'phone'].includes(field.type);
        const showMinMax = ['text', 'textarea'].includes(field.type);
        const showDefault = ['text', 'number', 'email', 'hidden'].includes(field.type);
        const showOptionsList = ['dropdown', 'radio', 'checkbox'].includes(field.type);

        document.getElementById('wrap_placeholder').classList.toggle('hidden', !showPlaceholder);
        document.getElementById('wrap_minmax').classList.toggle('hidden', !showMinMax);
        document.getElementById('wrap_default').classList.toggle('hidden', !showDefault);
        document.getElementById('wrap_options').classList.toggle('hidden', !showOptionsList);

        // Populate values
        if (field.label !== undefined) configInputs.label.value = field.label;
        if (field.placeholder !== undefined) configInputs.placeholder.value = field.placeholder;
        if (field.cssClass !== undefined) configInputs.cssClass.value = field.cssClass;
        if (field.required !== undefined) configInputs.required.checked = field.required;
        if (field.defaultValue !== undefined) configInputs.defaultValue.value = field.defaultValue;
        if (field.min !== undefined) configInputs.min.value = field.min;
        if (field.max !== undefined) configInputs.max.value = field.max;

        // Render Options array for Dropdown/Radio/Checkbox
        if (showOptionsList) {
            renderOptionsEditor(field);
        }
    }

    function renderOptionsEditor(field) {
        const container = document.getElementById('optionsListContainer');
        container.innerHTML = '';
        
        field.options.forEach((opt, index) => {
            const div = document.createElement('div');
            div.className = 'flex items-center mb-2';
            div.innerHTML = `
                <input type="text" class="flex-1 rounded border-gray-300 text-sm p-1.5 focus:ring-blue-500 focus:border-blue-500" value="${opt}">
                <button type="button" class="ml-2 text-red-500 hover:text-red-700 p-1" title="Remove Option">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            `;
            
            // Update option value
            div.querySelector('input').addEventListener('input', (e) => {
                field.options[index] = e.target.value;
                renderFields();
            });
            
            // Remove option
            div.querySelector('button').addEventListener('click', () => {
                field.options.splice(index, 1);
                renderOptionsEditor(field);
                renderFields();
            });
            
            container.appendChild(div);
        });
    }

    document.getElementById('btnAddOption').addEventListener('click', () => {
        if (!selectedFieldId) return;
        const field = formFields.find(f => f.id === selectedFieldId);
        if (field && field.options) {
            field.options.push('New Option ' + (field.options.length + 1));
            renderOptionsEditor(field);
            renderFields();
        }
    });

    document.getElementById('btnRemoveElement').addEventListener('click', () => {
        if (selectedFieldId) {
            deleteField(selectedFieldId);
        }
    });

    // Form Title Character Count
    const titleInput = document.getElementById('formTitle');
    const titleCount = document.getElementById('titleCount');
    titleInput.addEventListener('input', () => {
        titleCount.textContent = titleInput.value.length;
    });

    // Cancel / Next Logic
    document.getElementById('btnCancel').addEventListener('click', () => {
        if(confirm('Are you sure you want to clear the form?')) {
            formFields = [];
            selectedFieldId = null;
            titleInput.value = '';
            titleCount.textContent = '0';
            showFieldsPanel();
            renderFields();
        }
    });

    document.getElementById('btnNext').addEventListener('click', () => {
        const schema = {
            title: titleInput.value,
            fields: formFields.map(f => {
                // Return a clean schema without IDs if preferred, or keep IDs.
                // Assignment requires JSON schema output. Let's output it clean.
                return f;
            })
        };
        
        console.log('Form Schema:', schema);
        document.getElementById('jsonOutput').textContent = JSON.stringify(schema, null, 2);
        
        // Show Bootstrap Modal if Bootstrap is present, else simple alert
        if (typeof bootstrap !== 'undefined') {
            new bootstrap.Modal(document.getElementById('jsonModal')).show();
        } else {
            alert("Check console for JSON schema output.");
        }
    });
    
    // Initial Render
    renderFields();
});
