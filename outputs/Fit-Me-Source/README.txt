Fit-Me source
=============

Fit-Me-Final.html is the offline release. The numbered folders hold the original
approved Male/Female animation samples. Each approved.html can open by itself.

Add future exercises in a new numbered folder and register them in exercises.json.
Keep existing exercise IDs and folders stable. The build checks the SHA-256 of
each approved source and stops if one changes, so adding an exercise cannot
silently alter a previously approved animation.

Run node build.cjs from this source folder to produce Fit-Me-Final.html alongside
the source folder. The release embeds only the exercises in exercises.json.

Form review standard for every exercise
---------------------------------------
Use qualified coaching references for the specific exercise and variation.
Prefer a strength and conditioning organization or established exercise
library, supplemented by relevant biomechanics research when available.
Record the source, variation, and cues beside the sample before approval.
Check load path, hand or foot contact, joint alignment, and support in the
start, middle, and end poses and at full playback speed. Keep demonstration
tempo separate from a training prescription. Flag any form that cannot be
confirmed from the available view. Check both figures before integration.

Close-grip incline press sample references
https://www.nasm.org/resource-center/exercise-library/close-grip-bench-press
https://pmc.ncbi.nlm.nih.gov/articles/PMC5968970/
https://pmc.ncbi.nlm.nih.gov/articles/PMC11224528/
The research uses a flat bench. It provides close-grip reference context.
The requested sample depicts an incline variation and a front camera.
