export function buildVoiceSummary(pulseData) {
  if (!pulseData || !pulseData.success) {
    return 'No data found. Please load sample sprint data to hear the team pulse.';
  }

  const { score, risk, graph } = pulseData;

  return `Team Pulse Report. Your TeamPulse score is ${score.score} out of 100, status ${score.status}. ` +
    `Release failure chance is ${risk.failPercent} percent, level ${risk.level}. ` +
    `Root cause: ${risk.rootCause}. ` +
    `Bus factor: ${graph.busFactor} holds ${graph.busFactorPercent} percent of tasks. ` +
    `Overdue issues: ${score.overdue}. Overdue blockers: ${score.overdueBlockers}. ` +
    `Recommendation: ${risk.recommendation}.`;
}

export function playVoicePulse(pulseData, onEnd) {
  const text = buildVoiceSummary(pulseData);

  if (!('speechSynthesis' in window)) {
    return { success: false, message: 'Voice not supported in this browser', text };
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = 'en-US';

    if (onEnd) {
      utterance.onend = onEnd;
    }

    window.speechSynthesis.speak(utterance);
    return { success: true, message: 'Playing 30 second executive voice pulse', text };
  } catch (error) {
    return { success: false, message: error.message, text };
  }
}

export function stopVoicePulse() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  return { success: true, message: 'Voice stopped' };
}
