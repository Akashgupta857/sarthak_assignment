mkdir -p resources/views/components/fields

cat << 'INNER' > resources/views/components/fields/text-input.blade.php
<div class="field-wrapper mb-4" data-type="text">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">Text Input</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <input type="text" data-bind="input" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" disabled>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/textarea.blade.php
<div class="field-wrapper mb-4" data-type="textarea">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">Text Area</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <textarea data-bind="input" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" rows="3" disabled></textarea>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/number-input.blade.php
<div class="field-wrapper mb-4" data-type="number">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">Number Input</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <input type="number" data-bind="input" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" disabled>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/email-input.blade.php
<div class="field-wrapper mb-4" data-type="email">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">Email Input</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <input type="email" data-bind="input" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" disabled>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/phone-input.blade.php
<div class="field-wrapper mb-4" data-type="phone">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">Phone Input</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <input type="tel" data-bind="input" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" disabled>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/dropdown.blade.php
<div class="field-wrapper mb-4" data-type="dropdown">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">Dropdown</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <select data-bind="input" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" disabled>
        <option>Option 1</option>
    </select>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/radio.blade.php
<div class="field-wrapper mb-4" data-type="radio">
    <label class="block text-sm font-medium text-gray-700 mb-2">
        <span data-bind="label">Radio Buttons</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <div data-bind="options-container" class="space-y-2 pointer-events-none">
        <div class="flex items-center">
            <input type="radio" class="h-4 w-4 text-blue-600 border-gray-300" disabled>
            <label class="ml-2 block text-sm text-gray-900">Option 1</label>
        </div>
    </div>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/checkbox.blade.php
<div class="field-wrapper mb-4" data-type="checkbox">
    <label class="block text-sm font-medium text-gray-700 mb-2">
        <span data-bind="label">Checkboxes</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <div data-bind="options-container" class="space-y-2 pointer-events-none">
        <div class="flex items-center">
            <input type="checkbox" class="h-4 w-4 text-blue-600 border-gray-300 rounded" disabled>
            <label class="ml-2 block text-sm text-gray-900">Option 1</label>
        </div>
    </div>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/date-picker.blade.php
<div class="field-wrapper mb-4" data-type="date">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">Date Picker</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <input type="date" data-bind="input" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" disabled>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/file-upload.blade.php
<div class="field-wrapper mb-4" data-type="file">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">File Upload</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <input type="file" data-bind="input" class="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 pointer-events-none" disabled>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/title.blade.php
<div class="field-wrapper mb-4" data-type="title">
    <h2 data-bind="label" class="text-2xl font-bold text-gray-900">Section Title</h2>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/description.blade.php
<div class="field-wrapper mb-4" data-type="description">
    <p data-bind="label" class="text-sm text-gray-500">This is a description text...</p>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/newline.blade.php
<div class="field-wrapper mb-4 py-2" data-type="newline">
    <div class="w-full flex justify-center items-center h-4 border border-dashed border-gray-300 bg-gray-50 text-xs text-gray-400 rounded">New Line (Empty Space)</div>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/pagebreak.blade.php
<div class="field-wrapper mb-4" data-type="pagebreak">
    <div class="relative py-4">
        <div class="absolute inset-0 flex items-center" aria-hidden="true">
            <div class="w-full border-t border-gray-300 border-dashed"></div>
        </div>
        <div class="relative flex justify-center">
            <span class="bg-white px-2 text-sm text-gray-500">Page Break</span>
        </div>
    </div>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/hidden.blade.php
<div class="field-wrapper mb-4" data-type="hidden">
    <div class="w-full flex justify-between items-center p-2 border border-dashed border-gray-300 bg-gray-50 text-xs text-gray-400 rounded">
        <span>Hidden Field</span>
        <span data-bind="label" class="font-mono bg-gray-200 px-1 rounded text-gray-600"></span>
    </div>
    <input type="hidden" data-bind="input">
</div>
INNER

cat << 'INNER' > resources/views/components/fields/state.blade.php
<div class="field-wrapper mb-4" data-type="state">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">State</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <select data-bind="input" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" disabled>
        <option>Select State</option>
    </select>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/city.blade.php
<div class="field-wrapper mb-4" data-type="city">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">City</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <select data-bind="input" class="w-full rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" disabled>
        <option>Select City</option>
    </select>
</div>
INNER

cat << 'INNER' > resources/views/components/fields/statecity.blade.php
<div class="field-wrapper mb-4" data-type="statecity">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        <span data-bind="label">State & City</span>
        <span data-bind="required" class="text-red-500 hidden">*</span>
    </label>
    <div class="flex space-x-4">
        <select class="w-1/2 rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" disabled>
            <option>Select State</option>
        </select>
        <select class="w-1/2 rounded-md border-gray-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-gray-50 pointer-events-none" disabled>
            <option>Select City</option>
        </select>
    </div>
</div>
INNER
