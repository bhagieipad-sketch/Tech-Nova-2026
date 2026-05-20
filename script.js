
document.addEventListener('DOMContentLoaded', () => {
    

    const clockDisplayElement = document.getElementById('live-clocks');
    if (clockDisplayElement) {
        const updateSystemClock = () => {
            const chronologicalData = new Date();
            clockDisplayElement.textContent = chronologicalData.toLocaleString();
        };
        setInterval(updateSystemClock, 1000);
        updateSystemClock();
    }

    const entryFormElement = document.getElementById('regform');
    if (entryFormElement) {
        let users = []; 
        
        const sectorSelector = document.getElementById('target-event');
        const teamPanelContainer = document.getElementById('team-scale-box');
        const countInputElement = document.getElementById('team-headcount');
        const messageBoxBanner = document.getElementById('validation-feed');
        const quantitativeDisplay = document.getElementById('metric-counter');
        const outputStreamContainer = document.getElementById('roster-manifest-view');

        sectorSelector.addEventListener('change', (eventObj) => {
            if (eventObj.target.value === 'Hackathon') {
                teamPanelContainer.classList.remove('hidden-element');
            } else {
                teamPanelContainer.classList.add('hidden-element');
                countInputElement.value = ''; 
            }
        });

        entryFormElement.addEventListener('submit', (syntheticEvent) => {
            syntheticEvent.preventDefault();
            
            const parseName = document.getElementById('user-fullname').value.trim();
            const parseEmail = document.getElementById('user-email').value.trim();
            const parsePhone = document.getElementById('user-phone').value.trim();
            const parseRegNo = document.getElementById('user-regid').value.trim().toUpperCase();
            const parseEvent = sectorSelector.value;
            const parseTeamSize = countInputElement.value;

            messageBoxBanner.className = 'notification-box';
            messageBoxBanner.textContent = '';

            const syntaxPhoneRegex = /^[0-9]{10}$/;
            if (!syntaxPhoneRegex.test(parsePhone)) {
                triggerResponseBanner(messageBoxBanner, 'Unrecognized Phone sequence format. Check 10-digit requirements.', 'state-alert');
                return;
            }

            if (parseEvent === 'RoboWars') {
                triggerResponseBanner(messageBoxBanner, 'Operations terminal lock error: RoboWars access configurations are locked.', 'state-alert');
                return;
            }
            if (parseEvent === 'MechanicalWars') {
                triggerResponseBanner(messageBoxBanner, 'Operations terminal lock error: MechanicalWars access configurations are locked.', 'state-alert');
                return;
            }
            if (parseEvent === 'IOT Workshop') {
                triggerResponseBanner(messageBoxBanner, 'Operations terminal lock error: IOT Workshop access configurations are locked.', 'state-alert');
                return;
            }

            if (parseEvent === 'Hackathon') {
                if (parseTeamSize < 2 || parseTeamSize > 4) {
                    triggerResponseBanner(messageBoxBanner, ' Roster allocation anomaly: Hackathon clusters mandate a 2-4 index depth.', 'state-alert');
                    return;
                }
            }

            let redundancyDetected = false;
            for (let cursor = 0; cursor < users.length; cursor++) {
                if (users[cursor].regId === parseRegNo && users[cursor].segment === parseEvent) {
                    redundancyDetected = true;
                    break;
                }
            }

            if (redundancyDetected) {
                triggerResponseBanner(messageBoxBanner, `Security Collision: ID ${parseRegNo} is already mapped onto ${parseEvent}.`, 'state-alert');
                return;
            }

            users.push({ fullName: parseName, regId: parseRegNo, segment: parseEvent });
            
            triggerResponseBanner(messageBoxBanner, 'Admissions Matrix updated successfully! Record locked.', 'state-verified');
            quantitativeDisplay.textContent = users.length;
            
            const complexNode = document.createElement('div');
            complexNode.style.padding = "0.6rem";
            complexNode.style.borderBottom = "1px solid #e5e7eb";
            complexNode.innerHTML = `⚙️ <strong>${parseName}</strong> [${parseRegNo}] allocated to &raquo; <em>${parseEvent}</em>`;
            outputStreamContainer.appendChild(complexNode);

            entryFormElement.reset();
            teamPanelContainer.classList.add('hidden-element');
        });
    }

    const reviewFormElement = document.getElementById('evaluation-gate');
    if (reviewFormElement) {
        let structuralMetricsStack = []; 
        const logNotificationBanner = document.getElementById('critique-feed');
        const historicalManifestOutput = document.getElementById('historical-critiques-view');
        const systemMeanScoreDisplay = document.getElementById('ranning-average');

        reviewFormElement.addEventListener('submit', (eventContext) => {
            eventContext.preventDefault();

            const inputReviewer = document.getElementById('reivewers-name').value.trim();
            const inputIdVector = document.getElementById('reviewers-id').value.trim().toUpperCase();
            const inputSegment = document.getElementById('evaluated-domain').value;
            const inputScore = parseInt(document.getElementById('satisfction-index').value);
            const inputCritique = document.getElementById('analytical-critique').value.trim();

            logNotificationBanner.className = 'notification-box';
            logNotificationBanner.textContent = '';

            if (!inputSegment) {
                triggerResponseBanner(logNotificationBanner, 'Incomplete Parameter: Segment processing path empty.', 'state-alert');
                return;
            }
            if (inputScore < 1 || inputScore > 5) {
                triggerResponseBanner(logNotificationBanner, 'Boundary overflow: Evaluation index bounds limited between [1-5].', 'state-alert');
                return;
            }
            if (inputCritique.length < 20) {
                triggerResponseBanner(logNotificationBanner, 'Deficient descriptive detail. Analytical analysis requires >20 structural elements.', 'state-alert');
                return;
            }

            structuralMetricsStack.push({ operator: inputReviewer, idTag: inputIdVector, nodeSegment: inputSegment, scoreMetric: inputScore, analysisText: inputCritique });
            
            let combinedWeightScore = 0;
            structuralMetricsStack.forEach(dataUnit => {
                combinedWeightScore += dataUnit.scoreMetric;
            });
            const computedMean = (combinedWeightScore / structuralMetricsStack.length).toFixed(1);

            triggerResponseBanner(logNotificationBanner, 'Metric evaluation submitted and aggregated into production pipeline.', 'state-verified');
            systemMeanScoreDisplay.textContent = computedMean;

            const compositeFeedbackRow = document.createElement('div');
            compositeFeedbackRow.style.margin = "0.75rem 0";
            compositeFeedbackRow.style.paddingBottom = "0.75rem";
            compositeFeedbackRow.style.borderBottom = "1px solid #e5e7eb";
            compositeFeedbackRow.style.fontSize = "0.9rem";
            compositeFeedbackRow.innerHTML = `👤 <strong>${inputReviewer}</strong> rated cluster [${inputSegment}] at <strong>${inputScore}/5</strong><br><span style="color:#6b7280; font-style:italic;">"${inputCritique}"</span>`;
            historicalManifestOutput.appendChild(compositeFeedbackRow);

            reviewFormElement.reset();
        });
    }

    function triggerResponseBanner(domAnchor, notificationString, semanticStateClass) {
        domAnchor.textContent = notificationString;
        domAnchor.className = `notification-box ${semanticStateClass}`;
    }
});