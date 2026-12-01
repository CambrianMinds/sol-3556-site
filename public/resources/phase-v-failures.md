# Phase V failures at frozen parameters

Each entry is value followed by P/F. Gates: contacts = selected count; contact/front/rear RMS <=1 native px; support >=25/26; buried <0.05; held normal gap <0.1 radius. `NA/F` is unavailable, not zero. The 1000-px value is an empty-polyline penalty.

| Model | Selection | Root | Contacts | Contact px | Front px | Rear px | Support | Buried | Held gap/r |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| side_generator-cylinder | all_26 | -1 | 26 P | 0.1821 P | 26.749 F | 6.7357 F | 0 F | 0.9661 F | 0.013521 P |
| side_generator-cylinder | all_26 | 1 | 11 F | 4.5904 F | 18.563 F | 2.0909 F | 0 F | 0.66102 F | 0.011545 P |
| side_generator-cylinder | historical_clean_contact | -1 | 20 P | 0.1928 P | 26.267 F | 6.6894 F | 0 F | 0.9661 F | 0.011601 P |
| side_generator-cylinder | historical_clean_contact | 1 | 5 F | 4.8788 F | 0.59379 P | 0.62675 P | 19 F | 0 P | 0.0060474 P |
| side_generator-frustum | all_26 | -1 | 22 F | 1.5258 F | 1000 F | 6.6613 F | 0 F | 0.98305 F | 0.016688 P |
| side_generator-frustum | all_26 | 1 | 17 F | 2.0008 F | 0.24426 P | 0.41915 P | 20 F | 0 P | 0.014855 P |
| side_generator-frustum | historical_clean_contact | -1 | 17 F | 5.7004 F | 1000 F | 7.0569 F | 0 F | 0.98305 F | 0.019803 P |
| side_generator-frustum | historical_clean_contact | 1 | 12 F | 2.865 F | 0.24426 P | 0.41915 P | 20 F | 0 P | 0.019376 P |
| junction_rim-cylinder | all_26 | -1 | 26 P | 0.18216 P | 1000 F | 6.6482 F | 0 F | 0.9661 F | 0.013712 P |
| junction_rim-cylinder | all_26 | 1 | 9 F | 9.0677 F | 11.693 F | 0.43711 P | 3 F | 0.32203 F | 0.01133 P |
| junction_rim-cylinder | historical_clean_contact | -1 | 20 P | 0.19277 P | 1000 F | 6.6482 F | 0 F | 0.9661 F | 0.011167 P |
| junction_rim-cylinder | historical_clean_contact | 1 | 3 F | 15.314 F | 0.26586 P | 0.43711 P | 21 F | 0 P | NA F |
| junction_rim-frustum | all_26 | -1 | 26 P | 0.18427 P | 1000 F | 6.606 F | 0 F | 0.9661 F | 0.012713 P |
| junction_rim-frustum | all_26 | 1 | 17 F | 0.9296 P | 0.18917 P | 0.26718 P | 22 F | 0 P | 0.012378 P |
| junction_rim-frustum | historical_clean_contact | -1 | 20 P | 0.19304 P | 1000 F | 6.5766 F | 0 F | 0.9661 F | 0.03818 P |
| junction_rim-frustum | historical_clean_contact | 1 | 11 F | 1.4027 F | 0.18917 P | 0.26718 P | 22 F | 0 P | 0.0052167 P |
| junction_envelope-frustum | all_26 | -1 | 26 P | 0.18452 P | 1000 F | 6.5922 F | 0 F | 0.9661 F | 0.012661 P |
| junction_envelope-frustum | all_26 | 1 | 17 F | 0.88202 P | 0.19142 P | 0.27162 P | 22 F | 0 P | 0.012495 P |
| junction_envelope-frustum | historical_clean_contact | -1 | 20 P | 0.19302 P | 1000 F | 6.5922 F | 0 F | 0.9661 F | 0.039716 P |
| junction_envelope-frustum | historical_clean_contact | 1 | 11 F | 1.33 F | 0.19142 P | 0.27162 P | 22 F | 0 P | 0.0053355 P |
| oblique-cylinder | all_26 | -1 | 26 P | 0.18213 P | 1000 F | 6.5884 F | 0 F | 0.9661 F | 0.013818 P |
| oblique-cylinder | all_26 | 1 | 10 F | 7.0912 F | 15.167 F | 0.4072 P | 1 F | 0.45763 F | 0.0069149 P |
| oblique-cylinder | historical_clean_contact | -1 | 20 P | 0.19272 P | 1000 F | 6.5884 F | 0 F | 0.9661 F | 0.011352 P |
| oblique-cylinder | historical_clean_contact | 1 | 4 F | 0.57487 P | 0.16532 P | 0.29738 P | 22 F | 0.016949 P | 0.042616 P |
| oblique-frustum | all_26 | -1 | 26 P | 0.18253 P | 1000 F | 6.6181 F | 0 F | 0.9661 F | 0.013526 P |
| oblique-frustum | all_26 | 1 | 15 F | 1.1148 F | 0.16349 P | 0.24606 P | 22 F | 0 P | 0.013203 P |
| oblique-frustum | historical_clean_contact | -1 | 20 P | 0.1929 P | 1000 F | 6.5798 F | 0 F | 0.9661 F | 0.014733 P |
| oblique-frustum | historical_clean_contact | 1 | 9 F | 2.5256 F | 0.16349 P | 0.24606 P | 22 F | 0 P | 0.0028389 P |
