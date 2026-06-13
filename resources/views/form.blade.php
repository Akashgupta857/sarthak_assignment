<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Drag and Drop Form Builder</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#3b82f6',
                    }
                }
            }
        }
    </script>
    <!-- SortableJS -->
    <script src="https://cdn.jsdelivr.net/npm/sortablejs@latest/Sortable.min.js"></script>
    <style>
        .ghost-class { opacity: 0.5; background-color: #f3f4f6; }
        .drag-over { border-color: #3b82f6 !important; background-color: #eff6ff !important; }
    </style>
</head>
<body class="bg-gray-100 h-screen font-sans">
    <div class="h-full flex flex-col">
        <!-- Header -->
        <header class="bg-white shadow-sm z-10 border-b border-gray-200 py-3 px-6">
            <div class="flex flex-col mb-2 w-1/2">
                <input type="text" id="formTitle" maxlength="200"
                    class="text-2xl font-bold text-gray-800 border-b-2 border-transparent hover:border-gray-300 focus:border-blue-500 focus:outline-none bg-transparent transition-colors pb-1 placeholder-gray-400"
                    placeholder="Untitled Form">
                <div class="flex justify-between items-center mt-1">
                    <span class="text-xs text-gray-500">Submission URL: <a href="#" class="text-blue-500 hover:underline">/api/forms/submit</a></span>
                    <span class="text-xs text-gray-400"><span id="titleCount">0</span> / 200</span>
                </div>
            </div>
            
            <nav class="flex space-x-6 mt-4">
                <a href="#" class="pb-3 border-b-2 border-blue-500 text-blue-600 font-medium text-sm">Form Editor</a>
                <a href="#" class="pb-3 border-b-2 border-transparent text-gray-500 hover:text-gray-700 font-medium text-sm">Settings</a>
            </nav>
        </header>

        <!-- Main Content (2 Column Layout) -->
        <main class="flex-1 flex overflow-hidden">
            
            <!-- Left Canvas -->
            <div class="flex-1 overflow-y-auto p-8 bg-gray-50">
                <div class="max-w-3xl mx-auto bg-white rounded-xl shadow-sm min-h-full border border-gray-200">
                    <div id="dropCanvas" class="min-h-[500px] p-6 pb-20">
                        <!-- Placed fields will go here -->
                    </div>
                </div>
            </div>

            <!-- Right Sidebar (Palette & Options) -->
            <aside class="w-80 bg-white border-l border-gray-200 flex flex-col z-10 shadow-lg">
                <div class="flex border-b border-gray-200">
                    <button id="tabAddFields" class="flex-1 py-3 text-sm font-medium text-blue-600 border-b-2 border-blue-600 focus:outline-none bg-gray-50 active">
                        Add Fields
                    </button>
                    <button id="tabFieldOptions" class="flex-1 py-3 text-sm font-medium text-gray-500 border-b-2 border-transparent hover:text-gray-700 focus:outline-none">
                        Field Options
                    </button>
                </div>

                <div class="flex-1 overflow-y-auto p-4">
                    <!-- Palette Panel -->
                    <div id="addFieldsPanel" class="grid grid-cols-2 gap-2">
                        <!-- Draggable Tiles -->
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="text">Text Input</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="textarea">Text Area</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="number">Number Input</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="email">Email Input</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="phone">Phone Input</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="dropdown">Dropdown</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="radio">Radio Buttons</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="checkbox">Checkboxes</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="date">Date Picker</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="file">File Upload</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="title">Title</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="description">Description</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="newline">New Line</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="pagebreak">Page Break</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="hidden">Hidden Field</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="state">State</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="city">City</div>
                        <div class="p-3 border rounded text-sm text-center cursor-grab hover:border-blue-400 hover:bg-blue-50 bg-white shadow-sm" data-type="statecity">State & City</div>
                    </div>
                    
                    <!-- Helper invisible container for cloning logic -->
                    <div id="fieldPalette" class="hidden">
                        <!-- Elements dragged from here directly to canvas using sortable grouping -->
                        <div data-type="text">Text Input</div>
                        <div data-type="textarea">Text Area</div>
                        <div data-type="number">Number Input</div>
                        <div data-type="email">Email Input</div>
                        <div data-type="phone">Phone Input</div>
                        <div data-type="dropdown">Dropdown</div>
                        <div data-type="radio">Radio Buttons</div>
                        <div data-type="checkbox">Checkboxes</div>
                        <div data-type="date">Date Picker</div>
                        <div data-type="file">File Upload</div>
                        <div data-type="title">Title</div>
                        <div data-type="description">Description</div>
                        <div data-type="newline">New Line</div>
                        <div data-type="pagebreak">Page Break</div>
                        <div data-type="hidden">Hidden Field</div>
                        <div data-type="state">State</div>
                        <div data-type="city">City</div>
                        <div data-type="statecity">State & City</div>
                    </div>

                    <!-- Options Panel -->
                    <div id="fieldOptionsPanel" class="hidden space-y-4">
                        <div class="text-sm font-semibold text-gray-700 border-b pb-2">Configuration</div>
                        
                        <div>
                            <label class="block text-xs font-medium text-gray-700 mb-1">Label</label>
                            <input type="text" id="opt_label" class="w-full rounded border-gray-300 text-sm p-2 focus:ring-blue-500 focus:border-blue-500 border">
                        </div>

                        <div id="wrap_placeholder">
                            <label class="block text-xs font-medium text-gray-700 mb-1">Placeholder</label>
                            <input type="text" id="opt_placeholder" class="w-full rounded border-gray-300 text-sm p-2 focus:ring-blue-500 focus:border-blue-500 border">
                        </div>

                        <div>
                            <label class="block text-xs font-medium text-gray-700 mb-1">CSS Class</label>
                            <input type="text" id="opt_class" class="w-full rounded border-gray-300 text-sm p-2 focus:ring-blue-500 focus:border-blue-500 border">
                        </div>
                        
                        <div id="wrap_default">
                            <label class="block text-xs font-medium text-gray-700 mb-1">Default Value</label>
                            <input type="text" id="opt_default" class="w-full rounded border-gray-300 text-sm p-2 focus:ring-blue-500 focus:border-blue-500 border">
                        </div>

                        <div id="wrap_minmax" class="flex space-x-2 hidden">
                            <div class="w-1/2">
                                <label class="block text-xs font-medium text-gray-700 mb-1">Min Length/Value</label>
                                <input type="number" id="opt_min" class="w-full rounded border-gray-300 text-sm p-2 border">
                            </div>
                            <div class="w-1/2">
                                <label class="block text-xs font-medium text-gray-700 mb-1">Max Length/Value</label>
                                <input type="number" id="opt_max" class="w-full rounded border-gray-300 text-sm p-2 border">
                            </div>
                        </div>

                        <div class="flex items-center">
                            <input type="checkbox" id="opt_required" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded">
                            <label class="ml-2 block text-sm text-gray-900">Required Field</label>
                        </div>

                        <div id="wrap_options" class="hidden pt-4 border-t border-gray-200">
                            <label class="block text-xs font-medium text-gray-700 mb-2">Options List</label>
                            <div id="optionsListContainer"></div>
                            <button id="btnAddOption" class="mt-2 text-xs text-blue-600 hover:text-blue-800 font-medium py-1 px-2 border border-blue-200 rounded bg-blue-50">
                                + Add Option
                            </button>
                        </div>

                        <div class="pt-4 border-t border-gray-200 mt-6">
                            <button id="btnRemoveElement" class="w-full py-2 px-4 border border-red-300 text-red-600 rounded shadow-sm text-sm font-medium hover:bg-red-50 focus:outline-none">
                                Remove Element
                            </button>
                        </div>
                    </div>
                </div>
            </aside>
        </main>

        <!-- Footer -->
        <footer class="bg-white border-t border-gray-200 p-4 flex justify-between items-center z-10 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
            <button id="btnCancel" class="px-6 py-2 border border-gray-300 rounded shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none">
                Cancel
            </button>
            <button id="btnNext" class="px-6 py-2 border border-transparent rounded shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none">
                Next
            </button>
        </footer>
    </div>

    <!-- JSON Modal -->
    <div id="jsonModal" class="hidden fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onclick="document.getElementById('jsonModal').classList.add('hidden')"></div>
            <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
                <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                    <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">Form JSON Schema</h3>
                    <div class="mt-2">
                        <pre id="jsonOutput" class="bg-gray-50 p-4 rounded text-sm text-gray-800 overflow-x-auto max-h-96 overflow-y-auto border border-gray-200"></pre>
                    </div>
                </div>
                <div class="bg-gray-50 px-4 py-3 sm:px-6 flex justify-end">
                    <button type="button" class="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm" onclick="document.getElementById('jsonModal').classList.add('hidden')">
                        Close
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Hidden Blade Component Templates -->
    <template id="tpl-text"><x-fields.text-input /></template>
    <template id="tpl-textarea"><x-fields.textarea /></template>
    <template id="tpl-number"><x-fields.number-input /></template>
    <template id="tpl-email"><x-fields.email-input /></template>
    <template id="tpl-phone"><x-fields.phone-input /></template>
    <template id="tpl-dropdown"><x-fields.dropdown /></template>
    <template id="tpl-radio"><x-fields.radio /></template>
    <template id="tpl-checkbox"><x-fields.checkbox /></template>
    <template id="tpl-date"><x-fields.date-picker /></template>
    <template id="tpl-file"><x-fields.file-upload /></template>
    <template id="tpl-title"><x-fields.title /></template>
    <template id="tpl-description"><x-fields.description /></template>
    <template id="tpl-newline"><x-fields.newline /></template>
    <template id="tpl-pagebreak"><x-fields.pagebreak /></template>
    <template id="tpl-hidden"><x-fields.hidden /></template>
    <template id="tpl-state"><x-fields.state /></template>
    <template id="tpl-city"><x-fields.city /></template>
    <template id="tpl-statecity"><x-fields.statecity /></template>

    <!-- Custom Script -->
    <script src="{{ asset('js/form-builder.js') }}"></script>
    <script>
        // Setup Sortable on visible tiles, redirect drag to actual type string
        document.addEventListener('DOMContentLoaded', () => {
            const visibleTiles = document.getElementById('addFieldsPanel');
            Sortable.create(visibleTiles, {
                group: { name: 'shared', pull: 'clone', put: false },
                sort: false,
                onEnd: function(evt) {
                    // Handled by Canvas onAdd
                }
            });
        });
    </script>
</body>
</html>