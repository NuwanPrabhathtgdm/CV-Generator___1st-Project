document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const previewBtn = document.getElementById('preview-btn');
    const downloadBtn = document.getElementById('download-btn');
    const addEducationBtn = document.getElementById('add-education');
    const addExperienceBtn = document.getElementById('add-experience');
    const addOlExamBtn = document.getElementById('add-ol-exam');
    const addAlExamBtn = document.getElementById('add-al-exam');
    const uploadPhotoBtn = document.getElementById('upload-photo-btn');
    const photoUpload = document.getElementById('photo-upload');
    const photoPreview = document.getElementById('photo-preview');
    const autoFillSampleBtn = document.getElementById('auto-fill-sample');
    const autoFillClearBtn = document.getElementById('auto-fill-clear');
    const cvPreview = document.getElementById('cv-preview');
    const templateOptions = document.querySelectorAll('.template-option');
    const colorOptions = document.querySelectorAll('.color-option');
    
    // Current template and color
    let currentTemplate = 'modern';
    let currentColor = 'blue';
    
    // Event Listeners
    previewBtn.addEventListener('click', generatePreview);
    downloadBtn.addEventListener('click', downloadCV);
    addEducationBtn.addEventListener('click', addEducationEntry);
    addExperienceBtn.addEventListener('click', addExperienceEntry);
    addOlExamBtn.addEventListener('click', () => addExamRow('ol'));
    addAlExamBtn.addEventListener('click', () => addExamRow('al'));
    uploadPhotoBtn.addEventListener('click', () => photoUpload.click());
    photoUpload.addEventListener('change', handlePhotoUpload);
    autoFillSampleBtn.addEventListener('click', autoFillSampleData);
    autoFillClearBtn.addEventListener('click', clearAllData);
    
    // Template and color selection
    templateOptions.forEach(option => {
        option.addEventListener('click', function() {
            templateOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            currentTemplate = this.getAttribute('data-template');
            generatePreview();
        });
    });
    
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            colorOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            currentColor = this.getAttribute('data-color');
            updateColorScheme();
            generatePreview();
        });
    });
    
    // Initialize with one education and one experience entry
    addEducationEntry();
    addExperienceEntry();
    addExamRow('ol');
    addExamRow('al');
    
    // Generate CV Preview
    function generatePreview() {
        console.log('Generating CV Preview...');
        
        // Get form values
        const fullName = document.getElementById('fullName').value || 'Nuwan Prabhath';
        const profession = document.getElementById('profession').value || 'Full Stack Developer';
        const dateOfBirth = document.getElementById('dateOfBirth').value;
        const gender = document.getElementById('gender').value;
        const civilState = document.getElementById('civilState').value;
        const address = document.getElementById('address').value || 'Aratugaswela, Namaloya, Dambagalla';
        const phone = document.getElementById('phone').value || '078 3843082';
        const email = document.getElementById('email').value || 'nuwan.prabhath@example.com';
        const linkedin = document.getElementById('linkedin').value;
        const skills = document.getElementById('skills').value;
        
        // Format date of birth
        let formattedDOB = '';
        if (dateOfBirth) {
            const dob = new Date(dateOfBirth);
            formattedDOB = dob.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        }
        
        // Generate CV HTML
        let cvHTML = `
            <div class="cv-template-${currentTemplate} cv-color-${currentColor}">
                <div class="cv-header">
                    <img src="${photoPreview.src}" alt="Profile Photo" class="cv-photo">
                    <div class="cv-header-content">
                        <div class="cv-name">${fullName}</div>
                        <div class="cv-profession">${profession}</div>
                        <div class="cv-contact">
                            ${phone ? `<div><strong>Phone:</strong> ${phone}</div>` : ''}
                            ${email ? `<div><strong>Email:</strong> ${email}</div>` : ''}
                            ${address ? `<div><strong>Address:</strong> ${address}</div>` : ''}
                            ${linkedin ? `<div><strong>LinkedIn:</strong> ${linkedin}</div>` : ''}
                        </div>
                    </div>
                </div>
                
                <div class="cv-section">
                    <div class="cv-section-title">Personal Information</div>
                    <div class="cv-personal-info">
                        ${formattedDOB ? `<div><strong>Date of Birth:</strong> ${formattedDOB}</div>` : ''}
                        ${gender ? `<div><strong>Gender:</strong> ${gender}</div>` : ''}
                        ${civilState ? `<div><strong>Civil State:</strong> ${civilState}</div>` : ''}
                    </div>
                </div>
        `;
        
        // Education Section
        cvHTML += `
            <div class="cv-section">
                <div class="cv-section-title">Education</div>
        `;
        
        const educationEntries = document.querySelectorAll('.education-entry');
        educationEntries.forEach(entry => {
            const university = entry.querySelector('input[placeholder="University of Vavuniya"]').value || 'University of Vavuniya';
            const degree = entry.querySelector('input[placeholder="Bachelor of Information and Communication Technology"]').value || 'Bachelor of Information and Communication Technology';
            const fieldOfStudy = entry.querySelector('input[placeholder="Information and Communication Technology"]').value || 'Information and Communication Technology';
            const graduationStatus = entry.querySelector('select').value;
            const startDate = entry.querySelector('input[type="month"]:first-of-type').value;
            const endDate = entry.querySelector('input[type="month"]:last-of-type').value;
            const gpa = entry.querySelector('input[placeholder="3.5/4.0"]').value;
            
            // Format dates
            let formattedStartDate = '';
            let formattedEndDate = '';
            
            if (startDate) {
                const date = new Date(startDate);
                formattedStartDate = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
            }
            
            if (endDate) {
                const date = new Date(endDate);
                formattedEndDate = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
            } else {
                formattedEndDate = 'Present';
            }
            
            cvHTML += `
                <div class="cv-education-item">
                    <div class="cv-item-title">${university}</div>
                    <div class="cv-item-subtitle">${degree} in ${fieldOfStudy} - ${graduationStatus}</div>
                    <div class="cv-item-date">${formattedStartDate} - ${formattedEndDate}</div>
                    ${gpa ? `<div class="cv-item-gpa"><strong>GPA:</strong> ${gpa}</div>` : ''}
                </div>
            `;
        });
        
        cvHTML += `</div>`;
        
        // Exam Results Section
        const olExamRows = document.querySelectorAll('#ol-exam-table tbody tr');
        const alExamRows = document.querySelectorAll('#al-exam-table tbody tr');
        
        if (olExamRows.length > 0 || alExamRows.length > 0) {
            cvHTML += `
                <div class="cv-section">
                    <div class="cv-section-title">Exam Results</div>
            `;
            
            if (olExamRows.length > 0) {
                cvHTML += `
                    <h3 style="margin-top: 15px; margin-bottom: 10px; color: var(--secondary-color);">Ordinary Level (O/L)</h3>
                    <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
                        <thead>
                            <tr>
                                <th style="text-align: left; padding: 8px; border-bottom: 2px solid var(--primary-color); background-color: #f8f9fa;">Subject</th>
                                <th style="text-align: left; padding: 8px; border-bottom: 2px solid var(--primary-color); background-color: #f8f9fa;">Grade</th>
                                <th style="text-align: left; padding: 8px; border-bottom: 2px solid var(--primary-color); background-color: #f8f9fa;">Year</th>
                            </tr>
                        </thead>
                        <tbody>
                `;
                
                olExamRows.forEach(row => {
                    const subject = row.querySelector('.exam-subject').value || 'Subject';
                    const grade = row.querySelector('.exam-grade').value || 'Grade';
                    const year = row.querySelector('.exam-year').value || 'Year';
                    
                    cvHTML += `
                        <tr>
                            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${subject}</td>
                            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${grade}</td>
                            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${year}</td>
                        </tr>
                    `;
                });
                
                cvHTML += `
                        </tbody>
                    </table>
                `;
            }
            
            if (alExamRows.length > 0) {
                cvHTML += `
                    <h3 style="margin-top: 15px; margin-bottom: 10px; color: var(--secondary-color);">Advanced Level (A/L)</h3>
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr>
                                <th style="text-align: left; padding: 8px; border-bottom: 2px solid var(--primary-color); background-color: #f8f9fa;">Subject</th>
                                <th style="text-align: left; padding: 8px; border-bottom: 2px solid var(--primary-color); background-color: #f8f9fa;">Grade</th>
                                <th style="text-align: left; padding: 8px; border-bottom: 2px solid var(--primary-color); background-color: #f8f9fa;">Year</th>
                            </tr>
                        </thead>
                        <tbody>
                `;
                
                alExamRows.forEach(row => {
                    const subject = row.querySelector('.exam-subject').value || 'Subject';
                    const grade = row.querySelector('.exam-grade').value || 'Grade';
                    const year = row.querySelector('.exam-year').value || 'Year';
                    
                    cvHTML += `
                        <tr>
                            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${subject}</td>
                            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${grade}</td>
                            <td style="padding: 8px; border-bottom: 1px solid #ddd;">${year}</td>
                        </tr>
                    `;
                });
                
                cvHTML += `
                        </tbody>
                    </table>
                `;
            }
            
            cvHTML += `</div>`;
        }
        
        // Work Experience Section
        cvHTML += `
            <div class="cv-section">
                <div class="cv-section-title">Work Experience</div>
        `;
        
        const experienceEntries = document.querySelectorAll('.experience-entry');
        experienceEntries.forEach(entry => {
            const jobTitle = entry.querySelector('input[placeholder="Full Stack Developer"]').value || 'Full Stack Developer';
            const company = entry.querySelector('input[placeholder="Tech Solutions Lanka"]').value || 'Tech Solutions Lanka';
            const jobStartDate = entry.querySelector('input[type="month"]:first-of-type').value;
            const jobEndDate = entry.querySelector('input[type="month"]:last-of-type').value;
            const jobDescription = entry.querySelector('textarea').value || 'Job description goes here.';
            
            // Format dates
            let formattedJobStartDate = '';
            let formattedJobEndDate = '';
            
            if (jobStartDate) {
                const date = new Date(jobStartDate);
                formattedJobStartDate = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
            }
            
            if (jobEndDate) {
                const date = new Date(jobEndDate);
                formattedJobEndDate = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
            } else {
                formattedJobEndDate = 'Present';
            }
            
            cvHTML += `
                <div class="cv-experience-item">
                    <div class="cv-item-title">${jobTitle}</div>
                    <div class="cv-item-subtitle">${company}</div>
                    <div class="cv-item-date">${formattedJobStartDate} - ${formattedJobEndDate}</div>
                    <div class="cv-item-description">${jobDescription}</div>
                </div>
            `;
        });
        
        cvHTML += `</div>`;
        
        // Skills Section
        if (skills) {
            const skillsArray = skills.split(',').map(skill => skill.trim()).filter(skill => skill);
            
            cvHTML += `
                <div class="cv-section">
                    <div class="cv-section-title">Skills</div>
                    <div class="cv-skills">
            `;
            
            skillsArray.forEach(skill => {
                cvHTML += `<span class="cv-skill">${skill}</span>`;
            });
            
            cvHTML += `
                    </div>
                </div>
            `;
        }
        
        cvHTML += `</div>`;
        
        // Update preview
        cvPreview.innerHTML = cvHTML;
        console.log('CV Preview generated successfully');
    }
    
    // Download CV as PDF - Enhanced Version
    function downloadCV() {
        console.log('Starting PDF download process...');
        
        // First generate the preview if not already done
        if (cvPreview.innerHTML.trim() === '') {
            console.log('No preview found, generating preview first...');
            generatePreview();
        }
        
        // Show loading state
        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = 'Generating PDF...';
        downloadBtn.disabled = true;
        
        // Create a temporary container for PDF generation
        const tempContainer = document.createElement('div');
        tempContainer.innerHTML = cvPreview.innerHTML;
        
        // Add PDF-specific styles
        const pdfStyles = `
            <style>
                body {
                    font-family: Arial, sans-serif;
                    font-size: 12pt;
                    line-height: 1.4;
                    color: #000000;
                    margin: 0;
                    padding: 0;
                }
                .cv-preview {
                    width: 210mm;
                    min-height: 297mm;
                    padding: 20mm;
                    margin: 0;
                    background: white;
                }
                .cv-header {
                    display: flex;
                    align-items: center;
                    margin-bottom: 15mm;
                    padding-bottom: 5mm;
                    border-bottom: 2px solid #3498db;
                }
                .cv-photo {
                    width: 35mm;
                    height: 35mm;
                    margin-right: 10mm;
                    border-radius: 50%;
                    object-fit: cover;
                    border: 3px solid #3498db;
                }
                .cv-name {
                    font-size: 18pt;
                    font-weight: bold;
                    margin-bottom: 2mm;
                    color: #000000;
                }
                .cv-profession {
                    font-size: 14pt;
                    color: #666666;
                    margin-bottom: 3mm;
                }
                .cv-contact {
                    font-size: 10pt;
                    color: #000000;
                }
                .cv-section {
                    margin-bottom: 8mm;
                    page-break-inside: avoid;
                }
                .cv-section-title {
                    font-size: 14pt;
                    font-weight: bold;
                    color: #3498db;
                    border-bottom: 1px solid #3498db;
                    padding-bottom: 2mm;
                    margin-bottom: 4mm;
                }
                .cv-education-item, .cv-experience-item {
                    margin-bottom: 4mm;
                    page-break-inside: avoid;
                }
                .cv-item-title {
                    font-weight: bold;
                    font-size: 11pt;
                    color: #000000;
                }
                .cv-item-subtitle {
                    color: #666666;
                    font-style: italic;
                    font-size: 10pt;
                }
                .cv-item-date {
                    float: right;
                    color: #666666;
                    font-size: 10pt;
                }
                .cv-item-description {
                    margin-top: 2mm;
                    font-size: 10pt;
                    color: #000000;
                    text-align: justify;
                }
                .cv-skills {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 2mm;
                }
                .cv-skill {
                    background: #f0f0f0;
                    padding: 1mm 3mm;
                    border-radius: 3mm;
                    font-size: 9pt;
                    color: #000000;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 9pt;
                    margin-bottom: 4mm;
                }
                th, td {
                    padding: 2mm;
                    border: 1px solid #000000;
                    text-align: left;
                    color: #000000;
                }
                th {
                    background-color: #f8f9fa;
                    font-weight: bold;
                }
                .cv-personal-info div {
                    color: #000000;
                    font-size: 11pt;
                }
                * {
                    box-sizing: border-box;
                    max-width: 100%;
                }
            </style>
        `;
        
        tempContainer.insertAdjacentHTML('afterbegin', pdfStyles);
        
        // PDF configuration
        const opt = {
            margin: 15,
            filename: `CV_${document.getElementById('fullName').value || 'MyCV'}.pdf`,
            image: { 
                type: 'jpeg', 
                quality: 1.0 
            },
            html2canvas: { 
                scale: 3,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff',
                scrollX: 0,
                scrollY: 0,
                width: 794,
                height: tempContainer.scrollHeight,
                windowWidth: 794
            },
            jsPDF: { 
                unit: 'mm', 
                format: 'a4', 
                orientation: 'portrait',
                compress: true
            },
            pagebreak: { 
                mode: ['avoid-all', 'css', 'legacy'],
                before: '.cv-section',
                after: '.cv-section',
                avoid: ['.cv-header', '.cv-education-item', '.cv-experience-item']
            }
        };
        
        // Generate and download PDF
        html2pdf()
            .set(opt)
            .from(tempContainer)
            .save()
            .then(() => {
                console.log('PDF downloaded successfully!');
                downloadBtn.textContent = originalText;
                downloadBtn.disabled = false;
                alert('CV downloaded successfully with all details!');
            })
            .catch((error) => {
                console.error('PDF download error:', error);
                downloadBtn.textContent = originalText;
                downloadBtn.disabled = false;
                alert('Error downloading CV. Please try again.');
            });
    }
    
    // Add Education Entry
    function addEducationEntry() {
        const educationSection = document.getElementById('education-section');
        const newEntry = document.createElement('div');
        newEntry.className = 'education-entry';
        newEntry.innerHTML = `
            <div class="form-row">
                <div class="form-group">
                    <label>University/Institution</label>
                    <input type="text" placeholder="University of Vavuniya">
                </div>
                <div class="form-group">
                    <label>Degree</label>
                    <input type="text" placeholder="Bachelor of Information and Communication Technology">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Field of Study</label>
                    <input type="text" placeholder="Information and Communication Technology">
                </div>
                <div class="form-group">
                    <label>Graduation Status</label>
                    <select>
                        <option value="Graduated">Graduated</option>
                        <option value="Undergraduate">Undergraduate</option>
                        <option value="Postgraduate">Postgraduate</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="month">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="month">
                </div>
            </div>
            <div class="form-group">
                <label>GPA (Optional)</label>
                <input type="text" placeholder="3.5/4.0">
            </div>
            <button type="button" class="btn-secondary remove-education">Remove Education</button>
        `;
        
        educationSection.appendChild(newEntry);
        
        // Add event listener to remove button
        newEntry.querySelector('.remove-education').addEventListener('click', function() {
            educationSection.removeChild(newEntry);
        });
    }
    
    // Add Experience Entry
    function addExperienceEntry() {
        const experienceSection = document.getElementById('experience-section');
        const newEntry = document.createElement('div');
        newEntry.className = 'experience-entry';
        newEntry.innerHTML = `
            <div class="form-group">
                <label>Job Title</label>
                <input type="text" placeholder="Full Stack Developer">
            </div>
            <div class="form-group">
                <label>Company</label>
                <input type="text" placeholder="Tech Solutions Lanka">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="month">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="month">
                </div>
            </div>
            <div class="form-group">
                <label>Job Description</label>
                <textarea placeholder="Describe your responsibilities and achievements"></textarea>
            </div>
            <button type="button" class="btn-secondary remove-experience">Remove Experience</button>
        `;
        
        experienceSection.appendChild(newEntry);
        
        // Add event listener to remove button
        newEntry.querySelector('.remove-experience').addEventListener('click', function() {
            experienceSection.removeChild(newEntry);
        });
    }
    
    // Add Exam Row
    function addExamRow(type) {
        const tableId = type === 'ol' ? 'ol-exam-table' : 'al-exam-table';
        const examTableBody = document.querySelector(`#${tableId} tbody`);
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td><input type="text" class="exam-subject" placeholder="Mathematics"></td>
            <td><input type="text" class="exam-grade" placeholder="A"></td>
            <td><input type="number" class="exam-year" placeholder="2020" min="1900" max="2100"></td>
            <td><button type="button" class="btn-secondary remove-exam">Remove</button></td>
        `;
        
        examTableBody.appendChild(newRow);
        
        // Add event listener to remove button
        newRow.querySelector('.remove-exam').addEventListener('click', function() {
            examTableBody.removeChild(newRow);
        });
    }
    
    // Handle Photo Upload
    function handlePhotoUpload(event) {
        const file = event.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) {
                alert('File size must be less than 2MB');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = function(e) {
                photoPreview.src = e.target.result;
                generatePreview();
            };
            reader.readAsDataURL(file);
        }
    }
    
    // Auto-fill with sample data
    function autoFillSampleData() {
        document.getElementById('fullName').value = 'Nuwan Prabhath';
        document.getElementById('profession').value = 'Full Stack Developer';
        document.getElementById('dateOfBirth').value = '1998-05-15';
        document.getElementById('gender').value = 'Male';
        document.getElementById('civilState').value = 'Single';
        document.getElementById('address').value = 'Aratugaswela, Namaloya, Dambagalla';
        document.getElementById('phone').value = '078 3843082';
        document.getElementById('email').value = 'nuwan.prabhath@example.com';
        document.getElementById('linkedin').value = 'https://linkedin.com/in/nuwanprabhath';
        
        // Education
        const educationInputs = document.querySelectorAll('.education-entry input, .education-entry select');
        if (educationInputs.length >= 6) {
            educationInputs[0].value = 'University of Vavuniya';
            educationInputs[1].value = 'Bachelor of Information and Communication Technology';
            educationInputs[2].value = 'Information and Communication Technology';
            educationInputs[3].value = 'Graduated';
            educationInputs[4].value = '2026-09';
            educationInputs[5].value = '2026-09';
            educationInputs[6].value = '2.5/4.0';
        }
        
        // Skills
        document.getElementById('skills').value = 'JavaScript, React, Node.js, MongoDB, HTML, CSS, Git, REST APIs';
        
        // Work Experience
        const experienceInputs = document.querySelectorAll('.experience-entry input, .experience-entry textarea');
        if (experienceInputs.length >= 5) {
            experienceInputs[0].value = 'Full Stack Developer';
            experienceInputs[1].value = 'Tech Solutions Lanka';
            experienceInputs[2].value = '2027-07';
            experienceInputs[3].value = '';
            experienceInputs[4].value = 'Developed and maintained web applications using MERN stack. Collaborated with cross-functional teams to deliver high-quality software solutions. Implemented responsive designs and optimized application performance.';
        }
        
        // Add sample exam results
        const olTableBody = document.querySelector('#ol-exam-table tbody');
        const alTableBody = document.querySelector('#al-exam-table tbody');
        
        // Clear existing rows
        olTableBody.innerHTML = '';
        alTableBody.innerHTML = '';
        
        // Add O/L results
        const olSubjects = ['Mathematics', 'English', 'Science', 'History', 'IT'];
        const olGrades = ['A', 'A', 'B', 'A', 'A'];
        
        olSubjects.forEach((subject, index) => {
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td><input type="text" class="exam-subject" value="${subject}"></td>
                <td><input type="text" class="exam-grade" value="${olGrades[index]}"></td>
                <td><input type="number" class="exam-year" value="2018"></td>
                <td><button type="button" class="btn-secondary remove-exam">Remove</button></td>
            `;
            olTableBody.appendChild(newRow);
            
            newRow.querySelector('.remove-exam').addEventListener('click', function() {
                olTableBody.removeChild(newRow);
            });
        });
        
        // Add A/L results
        const alSubjects = ['Combined Mathematics', 'Physics', 'ICT'];
        const alGrades = ['A', 'B', 'A'];
        
        alSubjects.forEach((subject, index) => {
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
                <td><input type="text" class="exam-subject" value="${subject}"></td>
                <td><input type="text" class="exam-grade" value="${alGrades[index]}"></td>
                <td><input type="number" class="exam-year" value="2020"></td>
                <td><button type="button" class="btn-secondary remove-exam">Remove</button></td>
            `;
            alTableBody.appendChild(newRow);
            
            newRow.querySelector('.remove-exam').addEventListener('click', function() {
                alTableBody.removeChild(newRow);
            });
        });
        
        // Generate preview with sample data
        generatePreview();
    }
    
    // Clear all data
    function clearAllData() {
        // Clear all form inputs
        const inputs = document.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            if (input.type !== 'button' && input.type !== 'submit') {
                input.value = '';
            }
        });
        
        // Clear exam tables
        document.querySelector('#ol-exam-table tbody').innerHTML = '';
        document.querySelector('#al-exam-table tbody').innerHTML = '';
        
        // Reset photo
        photoPreview.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23ecf0f1'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='14' fill='%23999'%3EPhoto%3C/text%3E%3C/svg%3E";
        
        // Clear preview
        cvPreview.innerHTML = '';
        
        // Reset to one education and one experience entry
        const educationSection = document.getElementById('education-section');
        const experienceSection = document.getElementById('experience-section');
        
        educationSection.innerHTML = '';
        experienceSection.innerHTML = '';
        
        addEducationEntry();
        addExperienceEntry();
        addExamRow('ol');
        addExamRow('al');
    }
    
    // Update color scheme
    function updateColorScheme() {
        const root = document.documentElement;
        let primaryColor;
        
        switch(currentColor) {
            case 'blue':
                primaryColor = '#3498db';
                break;
            case 'green':
                primaryColor = '#2ecc71';
                break;
            case 'purple':
                primaryColor = '#9b59b6';
                break;
            case 'red':
                primaryColor = '#e74c3c';
                break;
            case 'orange':
                primaryColor = '#e67e22';
                break;
            case 'teal':
                primaryColor = '#1abc9c';
                break;
            case 'indigo':
                primaryColor = '#34495e';
                break;
            case 'pink':
                primaryColor = '#e84393';
                break;
            default:
                primaryColor = '#3498db';
        }
        
        root.style.setProperty('--primary-color', primaryColor);
    }
    
    // Initialize the application
    console.log('CV Generator initialized successfully');
    generatePreview(); // Generate initial preview
});