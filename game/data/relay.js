(() => {
  window.AtlasRelay = {
    upgrades: [
      { title: 'Delayed retrieval drills', detail: 'Practice recalling procedures a day after learning them.', lens: 'Psychology', cost: 2 },
      { title: 'Filter isolated pulses', detail: 'Require a short pattern of consistent signals before dispatch.', lens: 'Neuroscience', cost: 2 },
      { title: 'Read back the landmark', detail: 'Ask the speaker to clarify which location they meant.', lens: 'Linguistics', cost: 1 },
      { title: 'Run a distinguishing test', detail: 'Change the map while leaving signs in place. Report the observed capability.', lens: 'Philosophy', cost: 2 },
      { title: 'Rehearse a common signal', detail: 'Get both shifts to agree on the cue and demonstrate how they use it.', lens: 'Anthropology', cost: 1 },
      { title: 'Audit fresh edge cases', detail: 'Check unfamiliar settings on data kept separate from training.', lens: 'Computer Science & AI', cost: 2 }
    ],
    shifts: [
      { title: 'The night dispatch', brief: 'An ambiguous request comes in during a noisy shift. The wrong remedy can waste the rest of your time window.',
        faults: [
          { upgrade: 0, signature: 'The operator scored 92% in rehearsal but forgot the route after four days away.', resolved: 'Operators recalled the route after a delay.' },
          { upgrade: 1, signature: 'The receiver registers handoffs even on blank input trials.', resolved: 'Isolated background pulses stopped initiating dispatch.' },
          { upgrade: 2, signature: 'Operators disagree: the call says “by the bank,” and the map shows a bank branch and the riverbank.', resolved: 'The speaker confirmed the riverbank.' }
        ] },
      { title: 'Two crews at the airlock', brief: 'Harbor and Ridge need to coordinate an equipment pickup. Diagnostics point to two bottlenecks.',
        faults: [
          { upgrade: 1, signature: 'Old and new radios both send stray single pulses. The intended contact signal always repeats.', resolved: 'The intended repeated signal got through the filter.' },
          { upgrade: 2, signature: '“Bring the box with the hook” means different objects to different listeners.', resolved: 'The readback confirmed which box and whether the hook was a tool.' },
          { upgrade: 4, signature: 'Both crews see amber. Ridge explains that it means wait and Harbor demonstrates it as go.', resolved: 'Both crews used and acknowledged the newly agreed cue.' }
        ] },
      { title: 'The director’s certification', brief: 'A perfect public demo is headed for broader deployment. Recover only claims that the evidence can support.',
        faults: [
          { upgrade: 0, signature: 'New staff pass while the instructions stay visible but cannot reconstruct them the next morning.', resolved: 'Staff could independently recall the procedure the next day.' },
          { upgrade: 3, signature: 'The two controller accounts predict opposite routes if you move the map’s goal and leave the signs alone.', resolved: 'The changed goal let the team distinguish planning from sign-following.' },
          { upgrade: 5, signature: 'Every high-scoring test reused sunny routes also present in training. The next shift operates at night.', resolved: 'Fresh nighttime routes exposed failures that rehearsal scores hid.' }
        ] }
    ]
  };
})();
