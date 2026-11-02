import React, { useState } from "react";
import { HelpSection } from "../components/HelpSection";
import { HelpBody } from "../components/HelpBody";
import { HelpList } from "../components/HelpList";
import { HelpListItem } from "../components/HelpListItem";
import { HelpOrderedList } from "../components/HelpOrderedList";
import { HelpSubsection } from "../components/HelpSubsection";
import { HelpCallout } from "../components/HelpCallout";
import { HelpCollapsibleSection } from "../components/HelpCollapsibleSection";
import { HelpTabs } from "../components/HelpTabs";
import { HelpTab } from "../components/HelpTab";
import { HelpTabLabel } from "../components/HelpTabLabel";
/*import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";*/
import { NotStartedOutlined, Settings } from "@mui/icons-material";
//import SubwaySignButton from "../components/SubwaySignButton";

export function PurpleLine() {
  const [expandedId, setExpandedId] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  return (
    <HelpSection title="DNA Subway 2.0 - Purple Line" id="purple-line">
      <HelpSubsection title="Introduction" id="purple-line-intro">
        <HelpBody>
        The Purple Line provides the capability for analysis of microbiome and eDNA (environmental DNA) by implementing a simplified version of the QIIME 2 (pronounced "chime two") workflow. Using the Purple Line, you can analyze uploaded high throughput sequencing reads to identify species in microbial or environmental DNA samples. The Purple Line can be used with Illumina sequencing data, though support for Nanopore Sequencing Data is forthcoming.
      </HelpBody>
      <HelpBody><strong>Use Purple Line to:</strong></HelpBody>
      <HelpList>
        <HelpListItem>
          ...
        </HelpListItem>
        <HelpListItem>
          ...
        </HelpListItem>
        <HelpListItem>
          ...
        </HelpListItem>
        <HelpListItem>
          ...
        </HelpListItem>
        <HelpListItem>
          ...
        </HelpListItem>
        <HelpListItem>
          ...
        </HelpListItem>
      </HelpList>

      {false && <><HelpBody>After completing this general introduction, choose the workflow matching your sequencing method:</HelpBody>
      <HelpList>
        <HelpListItem>Purple Line – Illumina Workflow</HelpListItem>
        <HelpListItem>Purple Line – Nanopore Workflow</HelpListItem>
      </HelpList></>}
      <HelpBody>Metabarcoding uses high-throughput sequencing to analyze hundreds of thousands of DNA barcodes from complex mixtures of DNA. In a typical experiment, DNA is isolated from sterile swabs or material taken from different environmental locations or conditions. PCR is used to amplify a variable region, such as COI, or 12S or 16S ribosomal RNA genes, and sequence reads identify the variety and abundance of species from different samples. The analysis requires specialized software, such as QIIME 2.</HelpBody>
    </HelpSubsection> 
      <HelpSubsection title="Overview" id="purple-line-overview">
        <HelpBody>
          This document provides step-by-step instructions for analyzing sequencing data using the DNA Subway Purple Line.
        </HelpBody>
        <HelpBody>The <strong>Illumina Sequencing</strong> workflow consists of three major stops:</HelpBody>
        <HelpOrderedList>
          <HelpListItem>
            <strong>Manage</strong> – Import or choose DNA sequences and metadata for analysis.
          </HelpListItem>
          <HelpListItem>
            <strong>Refine</strong> – Demultiplex sequences, perform sequence quality control using DADA2, and generate alpha rarefaction curves.
          </HelpListItem>
          <HelpListItem>
            <strong>Analyze</strong> – Identify diversity and abundance via alpha diversity, beta diversity, taxonomic diversity, and Analysis of Composition of Microbiomes (ANCOM).
          </HelpListItem>
        </HelpOrderedList>

	{false && <><HelpBody>The <strong>Nanopore Sequencing</strong> workflow also consists of three major stops*:</HelpBody>
        <HelpOrderedList>
          <HelpListItem><strong>Select</strong> – Import nanopore data (FASTQ or POD5-derived basecalled reads)</HelpListItem>
          <HelpListItem>
            <strong>Edit</strong> – Filter reads, remove adapters, and generate consensus sequences
          </HelpListItem>
          <HelpListItem>
            <strong>Analyze</strong> – Identify matches (BLAST), align sequences (MUSCLE), and infer phylogenetic relationships (PHYLIP)
          </HelpListItem>
        </HelpOrderedList>
        <HelpBody>*<strong>Basecalling</strong> – Eligible users can request access to DNA Subway 2.0’s nanopore basecalling feature to convert nanopore signal data into DNA sequence data for import in the Select stop.</HelpBody></>}
      </HelpSubsection>
      {false && <HelpTabs headingId="purple-line-manage" heading="Manage" value={tabValue} onChange={setTabValue}></HelpTabs>}
      {false && <HelpTab label="Illumina"></HelpTab>}
        <HelpSubsection title="MANAGE — Importing Illumina Sequences and Metadata" id="purple-line-illumina-manage">
          <HelpBody>The Manage stop allows you to bring DNA sequences and metadata into your project. You may import Illumina fastq.gz files from Cyverse Data Store or your device.</HelpBody>
          <HelpBody><em>Available import methods for sequencing files:</em></HelpBody>
          <HelpList>
            <HelpListItem>Upload from Device — Upload “.fastq.gz” files from your computer or mobile device.</HelpListItem>
            <HelpListItem>Add From Cyverse — Login to your Cyverse account to import “.fastq.gz” files from Cyverse Data Store.</HelpListItem>
          </HelpList>
          <HelpBody><em>Available import methods for metadata files:</em></HelpBody>
          <HelpList>
            <HelpListItem>Upload from Device — Upload “.tsv” metadata files from your computer or mobile device.</HelpListItem>
            <HelpListItem>Add From Cyverse — Login to your Cyverse account to import “.tsv” metadata files from Cyverse Data Store.</HelpListItem>
            <HelpListItem>Create New — Create a metadata file based on the names of your sequencing files, which you can then edit.</HelpListItem>
          </HelpList>
          <HelpOrderedList>
            <HelpListItem>
              Follow the directions for your chosen input method.
              <HelpOrderedList type="a">
                <HelpListItem>
                  <strong>Sample Sets:</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Choose one or more sample sets and click “+” to add those sequences to your project.
                    </HelpListItem>
                  </HelpOrderedList>
                </HelpListItem>
                <HelpListItem>
                  <strong>DNALC Trace Files:</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Search for sequences using your Azenta/Genewiz tracking number, name of submitter, name of institution, or date of sample results. You may also use the arrows at the bottom of the page to navigate results, which are in chronological order, with the most recent results presented first.
                    </HelpListItem>
                    <HelpListItem>
                      Click on your results.
                    </HelpListItem>
                    <HelpListItem>
                      Add the desired sequences to your project.
                      <HelpOrderedList>
                        <HelpListItem>
                          Click “Select All” to add all sequences or individually select the sequences you wish to add.
                        </HelpListItem>
                        <HelpListItem>
                          Click “Add All to Project” to add selected sequences.
                        </HelpListItem>
                        <HelpListItem>
                          Clicking “Add All High Quality” will automatically add all sequences that do not have a low-quality warning.
                        </HelpListItem>
                        <HelpListItem>
                          Click “Close” to close the import menu when you have completed your imports.
                        </HelpListItem>
                      </HelpOrderedList>
                    </HelpListItem>
                    <HelpCallout variant="note" title="Note">Sequences flagged as low quality will appear with a warning icon.</HelpCallout>
                  </HelpOrderedList>
                </HelpListItem>
                <HelpListItem>
                  <strong>Upload from device:</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Navigate to the location in your file system that contains your sequence file(s).
                    </HelpListItem>
                    <HelpListItem>
                      Click “Open” to add your file(s).
                    </HelpListItem>
                  </HelpOrderedList>
                </HelpListItem>
                <HelpListItem>
                  <strong>Sequence Collection:</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Scroll through your collection or search by sequence name or date of entry to select the sequence(s) you wish to add using the checkbox
                    </HelpListItem>
                    <HelpListItem>
                      Click “Add to Project” to add the selected sequence(s). Click “Close” to close the sequence collection window.
                    </HelpListItem>
                  </HelpOrderedList>
                </HelpListItem>
                <HelpListItem>
                  <strong>Paste Sequence:</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Paste in your FASTA-formatted sequence(s) and press “Submit.”
                    </HelpListItem>
                  </HelpOrderedList>
                </HelpListItem>
                <HelpListItem>
                  <strong>GenBank:</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Enter your accession number(s), separated by commas, and click “Submit.”
                    </HelpListItem>
                  </HelpOrderedList>
                </HelpListItem>
                <HelpListItem>
                  <strong>BOLD Systems:</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Enter your Process ID(s), separated by commas, and click “Submit.”
                    </HelpListItem>
                  </HelpOrderedList>
                </HelpListItem>
              </HelpOrderedList>
            </HelpListItem>
          </HelpOrderedList>
          <HelpCallout variant="tip" title="Tips">
            <HelpList>
            <HelpListItem>
              You may import multiple sequences from multiple sources. If “.ab1” files are used, orientation (forward vs. reverse) can be set later in the Edit stop.
            </HelpListItem>
            <HelpListItem>
              Under Project Files’ you can see a listing of sequences that will be included in your project. A menu button next to each sequence allows you to delete them from your project, and if you have permission, rename sequences, or save them to your collection.
            </HelpListItem>
            </HelpList>
          </HelpCallout>
          <HelpCallout title="Concept — What Makes a High-Quality Sanger Read?">
            <HelpBody>
              Sanger sequencing produces an electropherogram—a graphical representation of the fluorescent peaks corresponding to A, T, C, and G. Early and late regions of a read often contain low-quality base calls due to weaker signal and peak overlap. Phred Scores shows how “confident” an algorithm is about each DNA base in a sequencing read. Higher scores mean higher confidence and fewer mistakes. For example, a score of 20 means about a 1 in 100 chance of being wrong, while a score of 30 means about a 1 in 1,000 chance. See{" "}<a href="https://en.wikipedia.org/wiki/Phred_quality_score">en.wikipedia.org/wiki/Phred_quality_score</a> for more information.
            </HelpBody>
            <HelpBody><strong>Key ideas:</strong></HelpBody>
            <HelpList>
              <HelpListItem>
                High-quality regions show clean, non-overlapping peaks.
              </HelpListItem>
              <HelpListItem>
                Trimming poor-quality ends improves BLAST accuracy and alignment performance.
              </HelpListItem>
              <HelpListItem>
                A single high-quality read can provide genus-level identification for many barcode genes (e.g., <em>COI</em>, <em>rbcL</em>).
              </HelpListItem>
            </HelpList>
          </HelpCallout>
        </HelpSubsection>
      {false && <HelpTab label="Nanopore">
        <HelpCollapsibleSection title="BASECALLING — Generating FASTQ files from POD5" id="blue-line-nanopore-basecall" expandedId={expandedId} setExpandedId={setExpandedId}>
          <HelpBody>Basecalling is the process of converting raw Oxford Nanopore signal data (“.pod5” files) into DNA sequence data (“.fastq” files). In DNA Subway, basecalling is provided as an integrated, cloud-based service using the nanopore Dorado basecalling software.</HelpBody>
          <HelpBody>Because basecalling is computationally intensive, this feature is restricted to faculty educators using nanopore sequencing in a classroom setting. Nanopore basecalling uses machine-learning models to interpret raw electrical signal data and assign nucleotide sequences with associated quality scores. More accurate models require more computation and therefore longer processing times. Access is granted by request and approval.</HelpBody>
          <HelpBody>Once basecalling is complete, the resulting FASTQ files can be used directly in the Blue Line – Nanopore workflow.</HelpBody>
          <HelpBody><strong>Planning and Use Considerations</strong></HelpBody>
          <HelpList>
            <HelpListItem>This feature is experimental and may occasionally be limited or unavailable.</HelpListItem>
            <HelpListItem>Access policies and usage limits may change as usage patterns and educational needs are better understood.</HelpListItem>
            <HelpListItem>Instructors should plan ahead and should not expect basecalling results to be available within minutes.</HelpListItem>
            <HelpListItem>Courses or activities that rely on basecalled data should allow sufficient buffer time for job completion.</HelpListItem>
          </HelpList>
          <HelpBody><strong>Access Requirements</strong></HelpBody>
          <HelpBody>To use the basecalling feature, users must:</HelpBody>
          <HelpOrderedList>
            <HelpListItem>Create and log in to a DNA Subway account.</HelpListItem>
            <HelpListItem>Navigate to Account Settings.</HelpListItem>
            <HelpListItem>Verify their email address.<br />
            <HelpCallout variant="note" title="Note">A .edu email domain is strongly recommended.</HelpCallout></HelpListItem>
            <HelpListItem>Request enhanced permissions for basecalling.</HelpListItem>
            <HelpListItem>Provide a brief but detailed explanation of how the basecalling feature will be used in an educational setting.</HelpListItem>
          </HelpOrderedList>
          <HelpBody>Requests are reviewed before access is granted. Approval is not automatic.</HelpBody>
          <HelpBody><strong>Running a Basecalling Job</strong></HelpBody>
          <HelpBody>Once approved, basecalling can be accessed from the Sequences tab.</HelpBody>
          <HelpOrderedList>
            <HelpListItem>Navigate to the Sequences tab in your dashboard.</HelpListItem>
            <HelpListItem>Click New Basecall.</HelpListItem>
            <HelpListItem>Upload one or more nanopore “.pod5” files.</HelpListItem>
            <HelpListItem>Enter a name for your output file.</HelpListItem>
            <HelpListItem>
              Select a basecalling model:
              <HelpList>
                <HelpListItem>Fast</HelpListItem>
                <HelpListItem>High-Accuracy</HelpListItem>
                <HelpListItem>Super Accurate</HelpListItem>
              </HelpList>
            </HelpListItem>
            <HelpListItem>Select the sequencing kit used for your nanopore run.</HelpListItem>
            <HelpListItem>Click Run Basecaller to submit the job.</HelpListItem>
          </HelpOrderedList>
          <HelpCallout variant="note" title="Note">The Super Accurate model produces the highest-quality reads but may require hours to days to complete, depending on dataset size.</HelpCallout>
          <HelpBody><strong>Monitoring and Output</strong></HelpBody>
          <HelpBody>Submitted jobs are processed asynchronously. You may navigate away from DNA Subway while the job runs. You will receive an email notification when the job completes. Completed basecalled reads will be available as FASTQ files and can be selected in the Blue Line – Nanopore workflow under Basecall Results.</HelpBody>
        </HelpCollapsibleSection>
        <HelpSubsection title="SELECT — Importing Nanopore Sequences" id="blue-line-nanopore-select">
          <HelpBody>At the Select stop, you will choose which DNA sequences to analyze. There are five potential ways to import sequences:</HelpBody>
          <HelpBody><em>Available import methods:</em></HelpBody>
          <HelpList>
            <HelpListItem>
              <strong>Sample Sets:</strong> These are example datasets provided for users. They are useful for following published tutorials or testing the platform before analyzing your own data.
            </HelpListItem>
            <HelpListItem>
              <strong>Sequence Collection:</strong> Use sequences that you have previously saved, or that have been shared with your account by other users.<br />
              <HelpCallout variant="note" title="Note">You can import both Sanger and nanopore sequences, but Sanger sequences will only be available in the “Analyze” stop for your project.</HelpCallout>
            </HelpListItem>
            <HelpListItem>
              <strong>Basecall Results:</strong> These are FASTQ sequence files that have been generated from POD5 files using DNA Subway’s basecalling tool. Logged in authorized users may access the Basecalling feature from their account dashboard. You may also use the dashboard to request access to this feature. <br />
              <HelpCallout variant="note" title="Note">Basecalling is only available to faculty users of DNA Subway using the tool for teaching purposes. Limits apply to the amount of basecalling permitted per user.</HelpCallout>
            </HelpListItem>
            <HelpListItem>
              <strong>Upload nested folders (fastq_pass):</strong> The expected input for this option is a fastq_pass folder containing multiple folders (i.e. barcode01, barcode02,...) which each contain fastq files taken from different barcoded samples. These may be uncompressed (i.e., “.fastq”) or compressed (“.fastq.gz”).
            </HelpListItem>
            <HelpListItem>
              <strong>Upload multiple files (fastq):</strong> The expected input for this option is two or more fastq or fastq.gz files that all originate from the same sample.
            </HelpListItem>
          </HelpList>
          <HelpCallout variant="note" title="Note">Blue Line analyses using nanopore sequencing assumes that the sample sequenced is a PCR product from a single barcode locus (e.g., rbcL, COI, ITS) from a single sample (i.e., a single species). While it is possible to analyze complex mixtures of DNA and/or amplicons sequenced using nanopore, Blue Line is currently configured for a single locus/single species DNA barcode.</HelpCallout>
          <HelpOrderedList>
            <HelpListItem>
              Follow the directions for your chosen input method.
              <HelpOrderedList type="a">
                <HelpListItem>
                  <strong>Sample Sets:</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Choose one or more sample sets and click “+” to add those sequences to your project.
                    </HelpListItem>
                  </HelpOrderedList>
                </HelpListItem>
                <HelpListItem>
                  <strong>Sequence Collection:</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Scroll through your collection or search by sequence name or date of entry to select the sequence(s) you wish to add using the checkbox.
                    </HelpListItem>
                    <HelpListItem>
                      Click “Add to Project” to add the selected sequence(s). Click “Close” to close the sequence collection window.
                    </HelpListItem>
                  </HelpOrderedList>
                </HelpListItem>
                <HelpListItem>
                  <strong>Basecall Results:</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      If you have used the DNA Subway basecalling feature, select from the completed basecalled jobs you have submitted.
                    </HelpListItem>
                  </HelpOrderedList>
                </HelpListItem>
                <HelpListItem>
                  <strong>Upload nested folders (fastq_pass):</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Select “Upload nested folders (fastq_pass)” and click “Upload”; select a folder containing individual folders of fastq files to upload to the project.
                    </HelpListItem>
                  </HelpOrderedList>
                  <HelpCallout variant="note" title="Notes">You may upload up to 5GB of data.<br />Older browsers and older mobile devices (especially older iPhones) may not give the option to select a folder. If you see a file picker instead of a folder picker, choose “Upload multiple files (fastq)” instead.</HelpCallout>
                </HelpListItem>
                <HelpListItem>
                  <strong>Upload multiple files (fastq):</strong>
                  <HelpOrderedList type="i">
                    <HelpListItem>
                      Select “Upload multiple files (fastq_pass)”. Enter name for the group of files and click “Upload”; select one or more individual fastq files to upload to the project. 
                    </HelpListItem>
                  </HelpOrderedList>
                  <HelpCallout variant="note" title="Note">You may upload up to 5GB of data</HelpCallout>
                </HelpListItem>
              </HelpOrderedList>
            </HelpListItem>
          </HelpOrderedList>
          <HelpCallout variant="tip" title="Tip">Under “Project Files” you can see a listing of sequences that will be included in your project. Because nanopore data may consist of hundreds or thousands of reads, we do not present an option here to examine individual reads. A menu button next to each sequence allows you to delete them from your project, and if you have permission, rename sequences, or save them to your collection.</HelpCallout>
        </HelpSubsection>
      </HelpTab>}
      <HelpTabs headingId="blue-line-edit"  heading="Edit" value={tabValue} onChange={setTabValue}>
      <HelpTab label="Sanger">
        <HelpSubsection title="EDIT — Trimming and Preparing Reads" id="blue-line-sanger-edit">
          <HelpBody>The Edit stop allows you to clean your sequences before analysis. This improves accuracy in BLAST and alignment results. Generally, it is recommended to trim sequences to remove unreliable base calls.</HelpBody>
          <HelpBody>The Edit stop includes:</HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              Trim Sequences — Remove low-quality ends
            </HelpListItem>
            <HelpListItem>
              Pair Sequences (optional) — Combine forward and reverse reads
            </HelpListItem>
            <HelpListItem>
              Edit Consensus — Fine-tune consensus sequences generated from paired reads
            </HelpListItem>
          </HelpOrderedList>
          <HelpBody><strong><em>Automatic Trim:</em></strong></HelpBody>
          <HelpBody>This approach will use an automatic method to trim low-quality base calls.</HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              Click “Auto Trim All.”
            </HelpListItem>
            <HelpListItem>
              The system trims low-quality bases (Phred score ≤ 20) from both ends.
            </HelpListItem>
          </HelpOrderedList>
          <HelpBody><strong><em>Manual Trim:</em></strong></HelpBody>
          <HelpBody>This approach allows you to individually select and trim sequences.</HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              Under “Select a sequence to trim,” choose an individual sequence using the dropdown menu.
            </HelpListItem>
            <em><HelpCallout variant="note" title="Note">Undetermined bases are designated as “n.” Lower-quality base calls are shown as lowercase nucleotides, while higher-quality base calls are shown as uppercase nucleotides.</HelpCallout></em>
            <HelpListItem>
              Click on the nucleotide at the point where you wish to trim the 5’ (beginning) of the sequence. The trace file at that position will be displayed in the ABI Viewer inset. A thin strikethrough line will also appear, indicating which nucleotides will be trimmed.
            </HelpListItem>
            <HelpListItem>
              Click on the nucleotide at the point where you wish to trim the 3’ (end) of the sequence. The trace file at that position will again be displayed in the ABI Viewer inset. A thin strikethrough line will indicate which nucleotides will be trimmed.
            </HelpListItem>
            <HelpListItem>
              When you have selected the desired nucleotides to trim, click “Save Trim.”
            </HelpListItem>
          </HelpOrderedList>
          <HelpCallout variant="tip" title="Tips">
            <HelpList>
              <HelpListItem>
                Click “Clear Selection” to undo your selections.
              </HelpListItem>
              <HelpListItem>
                Click “Revert to Original” to restore any trims made previously, including those applied using the Auto Trim feature.
              </HelpListItem>
              <HelpListItem>
                Click “View Suggested” to preview a recommended trimming range based on base quality.
              </HelpListItem>
            </HelpList>
          </HelpCallout>
          <HelpCallout title="Concept — Why Trim Sanger Sequences?" id="blue-line-sanger-trim-concept">
            <HelpBody>
              Trimming reduces noise created by uncertain base calls. Low-quality regions can mislead BLAST and distort alignments.
            </HelpBody>
            <HelpBody>Example:</HelpBody>
            <HelpList>
              <HelpListItem>
                A Phred score of 20 corresponds to a 1% error rate.
              </HelpListItem>
              <HelpListItem>
                Trimming regions below this threshold increases confidence in downstream results.
              </HelpListItem>
            </HelpList>
            <HelpBody>Impact:</HelpBody>
            <HelpList>
              <HelpListItem>
                Higher-quality sequences yield more accurate species matches.
              </HelpListItem>
              <HelpListItem>
                Alignments produced by MUSCLE are more reliable when low-quality ends are removed.
              </HelpListItem>
            </HelpList>
          </HelpCallout>
        </HelpSubsection>
        <HelpSubsection title="Pair Sequences — Instructions" id="blue-line-sanger-pair">
          <HelpBody>
            If both forward and reverse Sanger reads were produced from the same sample, pairing them generates a more accurate consensus sequence. At this optional stop, you can pair complementary sequences—those for which you have forward and reverse sequencing reads. Pairing information from two reads allows you to generate a consensus read with an increased certainty than from one read alone.
          </HelpBody>
          <HelpCallout variant="tip" title="Tip">
            <HelpList>
              <HelpListItem>
                Pairing is optional. If only one read direction is available, proceed directly to analysis.
              </HelpListItem>
              <HelpListItem>
                Reference sequence data will generally be in the 5’>3’ orientation. When conducting alignments, you may need to flag your sequence orientation to use in multiple sequence alignments later in your analysis if your read(s) are 3’>5’ oriented.
              </HelpListItem>
            </HelpList>
          </HelpCallout>
          <HelpBody><strong><em>Auto Pair:</em></strong></HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              Click “Auto Pair Unpaired.”
            </HelpListItem>
            <HelpListItem>
              Reads with matching names and opposite orientations (_F, _R) are paired automatically.
            </HelpListItem>
          </HelpOrderedList>
          <HelpBody><strong><em>Manual Pair:</em></strong></HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              Select two sequences representing the same sample.
            </HelpListItem>
            <HelpListItem>
              Set orientation labels (F or R) if needed.
            </HelpListItem>
            <HelpListItem>
              Click “Save Pair.”
            </HelpListItem>
          </HelpOrderedList>
          <HelpBody><strong>Unpairing:</strong></HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              Click the trash icon next to a paired sequence to remove the pairing.
            </HelpListItem>
          </HelpOrderedList>
          <HelpCallout variant="note" title="Notes">
            <HelpList>
              <HelpListItem>
                Only files with trace data (i.e., “.ab1” files) will be available in the dropdown menu.
              </HelpListItem>
              <HelpListItem>
                Undetermined bases are designated as “n”.
              </HelpListItem>
            </HelpList>
          </HelpCallout>
        </HelpSubsection>
        <HelpSubsection title="Edit Consensus — Instructions" id="blue-line-sanger-consensus-edit">
          <HelpBody>
            Consensus sequences generated from paired reads can be refined. At this optional stop, you can further edit any consensus sequence generated by the pairing stop. Complementary sequences may not fully overlap; a second trimming step will allow you to limit the consensus only to the portion of the sequences that fully overlap.
          </HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              Select a paired sequence from the “Edit Consensus” dropdown.
            </HelpListItem>
            <HelpListItem>
              Review the displayed alignment of forward, reverse, and consensus sequences.
            </HelpListItem>
            <HelpListItem>
              Trim the consensus to include only regions where both reads overlap.
            </HelpListItem>
            <HelpListItem>
              Click “Save Trim” to finalize.
            </HelpListItem>
          </HelpOrderedList>
          <HelpCallout variant="note" title="Notes">
            <HelpList>
              <HelpListItem>
                Only paired sequences will appear in these menus.
              </HelpListItem>
              <HelpListItem>
                The consensus sequence typically contains fewer errors than either read alone.
              </HelpListItem>
              <HelpListItem>
                In the paired sequences displayed, undetermined bases are designated as “n”.
              </HelpListItem>
            </HelpList>
          </HelpCallout>
          <HelpCallout title="Concept — What Is a Consensus Sequence?" id="blue-line-sanger-consensus-concept">
            <HelpBody>
              A consensus sequence represents the most likely true DNA sequence given multiple reads.
            </HelpBody>
            <HelpBody>Forward and reverse Sanger reads rarely overlap perfectly:</HelpBody>
            <HelpList>
              <HelpListItem>
                Their high-quality regions may differ.
              </HelpListItem>
              <HelpListItem>
                Peaks may resolve differently.
              </HelpListItem>
            </HelpList>
            <HelpBody>The consensus:</HelpBody>
            <HelpList>
              <HelpListItem>
                Combines information from both reads.
              </HelpListItem>
              <HelpListItem>
                Reduces sequencing errors.
              </HelpListItem>
              <HelpListItem>
                Produces a more reliable barcode sequence for BLAST and phylogenetic analysis.
              </HelpListItem>
            </HelpList>
          </HelpCallout>
        </HelpSubsection>
      </HelpTab>
      <HelpTab label="Nanopore">
        <HelpSubsection title="EDIT — Filtering and Preparing Reads" id="blue-line-nanopore-edit-prepare">
          <HelpBody>Nanopore sequencing produces long reads that vary widely in quality. Unlike Sanger, which outputs one high-quality read, nanopore generates hundreds or thousands of reads per sample.</HelpBody>
          <HelpBody>Important characteristics:</HelpBody>
          <HelpList>
            <HelpListItem>
              Read lengths vary — some reads may be too short or unexpectedly long.
            </HelpListItem>
            <HelpListItem>
              Per-base accuracy depends on chemistry and basecalling.
            </HelpListItem>
            <HelpListItem>
              Adapter sequences are present at both ends and must be removed.
            </HelpListItem>
            <HelpListItem>
              Because raw nanopore reads contain noise, quality filtering and trimming are essential before downstream analysis.
            </HelpListItem>
          </HelpList>
        </HelpSubsection>
        <HelpSubsection title="EDIT — Filtering, Trimming, and Generating Consensus" id="blue-line-nanopore-edit">
          <HelpBody>The Edit stop includes three computational tools:</HelpBody>
          <HelpOrderedList>
            <HelpListItem>Fastp — Perform read quality filtering.</HelpListItem>
            <HelpListItem>Porechop — Remove adapters and barcodes.</HelpListItem>
            <HelpListItem>Medaka — Generate a high-accuracy consensus sequence.</HelpListItem>
          </HelpOrderedList>
          <HelpBody>After these steps, the Edit stop concludes with a list of consensus sequences available for analysis.</HelpBody>
        </HelpSubsection>
        <HelpSubsection title="Fastp" id="blue-line-nanopore-fastp">
          <HelpBody>Fastp improves nanopore data quality by removing low confidence reads and trimming low-quality ends.</HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              Run Fastp using your preferred approach:
              <HelpOrderedList type="a">
                <HelpListItem>Click “Fastp All” to run Fastp with default settings</HelpListItem>
                <HelpListItem>Click <NotStartedOutlined /> to run Fastp on samples individually</HelpListItem>
		{false && <HelpListItem>Click <Settings /> to run Fastp with your choice of parameter settings</HelpListItem>}
              </HelpOrderedList>
            </HelpListItem>
            <HelpListItem>Review your Fastp results.</HelpListItem>
          </HelpOrderedList>
          <HelpBody><strong>Fastp Report:</strong> The Fastp documentation gives some explanation of Fastp usage and settings (<a href="https://github.com/OpenGene/fastp">https://github.com/OpenGene/fastp</a>). Some report features to note include:</HelpBody>
          <HelpBody><em>General</em></HelpBody>
          <HelpList>
            <HelpListItem>“mean length before filtering”: Average sequence read length before any filtering by Fastp</HelpListItem>
            <HelpListItem>“mean length after filtering”: Average sequence read length after any filtering by Fastp</HelpListItem>
            <HelpListItem>“total reads”: total number of sequence reads in sample</HelpListItem>
            <HelpListItem>“total bases”: total number of bases reads in sample</HelpListItem>
            <HelpListItem>“Q20 bases”: total number of bases in sample with a Phred quality score of 20 or greater (more on Q scores at <a href="https://en.wikipedia.org/wiki/Phred_quality_score">https://en.wikipedia.org/wiki/Phred_quality_score</a></HelpListItem>
            <HelpListItem>“Q30 bases”: total number of bases in sample with a Phred quality score of 30 or greater (more on Q scores at <a href="https://en.wikipedia.org/wiki/Phred_quality_score">https://en.wikipedia.org/wiki/Phred_quality_score</a></HelpListItem>
          </HelpList>
          <HelpBody><em>After filtering</em></HelpBody>
          <HelpList>
            <HelpListItem>“total reads”: number of reads that passed filter settings; these will be processed next by Porechop and Medaka.</HelpListItem>
          </HelpList>
          <HelpBody><em>Filtering result</em></HelpBody>
          <HelpList>
            <HelpListItem>“reads with low quality”: number of reads that did not pass filter settings; these will not be processed further.</HelpListItem>
            <HelpListItem>“reads too short”: number of reads that did not pass filter because they did not meet the minimum length (default 15bp or custom setting); these will not be processed further.</HelpListItem>
          </HelpList>
          <HelpCallout variant="tip" title="Tips">
            <HelpList>
              <HelpListItem>Extremely small numbers of remaining reads may indicate problems with amplification, library prep, or sequencing quality.</HelpListItem>
              <HelpListItem>Higher-quality and more uniform read sets produce more reliable consensus sequences in Medaka.</HelpListItem>
            </HelpList>
          </HelpCallout>
          <HelpCallout title="Concept — Why Filter Nanopore Reads?" id="blue-line-nanopore-filter-concept">
            <HelpBody>Nanopore sequencing is powerful because it generates many long reads, but raw reads often contain:</HelpBody>
            <HelpList>
              <HelpListItem>High error rates</HelpListItem>
              <HelpListItem>Short fragments</HelpListItem>
              <HelpListItem>Adapter contamination</HelpListItem>
              <HelpListItem>Non-target amplicons</HelpListItem>
            </HelpList>
            <HelpBody>Filtering improves:</HelpBody>
            <HelpList>
              <HelpListItem>Signal-to-noise ratio</HelpListItem>
              <HelpListItem>Accuracy of consensus calling</HelpListItem>
              <HelpListItem>Quality of downstream BLAST and alignment analyses</HelpListItem>
            </HelpList>
            <HelpBody>For DNA barcoding, the goal is a single, clean amplicon sequence representing the species of interest.</HelpBody>
          </HelpCallout>
        </HelpSubsection>
        <HelpSubsection title="Porechop" id="blue-line-nanopore-porechop">
          <HelpBody>Porechop finds sequencing adapters and indices (also called barcodes, but unrelated to DNA barcodes for species identification) that were attached to the original DNA sequence. Run Porechop to identify and remove these sequences.</HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              Run Porechop using your preferred approach:
              <HelpOrderedList type="a">
                <HelpListItem>Click “Porechop All” to run Porechop with default settings</HelpListItem>
                <HelpListItem>Click <NotStartedOutlined /> to run Porechop on samples individually</HelpListItem>
              </HelpOrderedList>
            </HelpListItem>
            <HelpListItem>Review your Porechop results</HelpListItem>
          </HelpOrderedList>
          <HelpBody><strong>Porechop Report:</strong> The Porechop documentation gives some explanation of Porechop usage and settings (<a href="https://github.com/rrwick/Porechop">https://github.com/rrwick/Porechop</a>). Some report features to note include:</HelpBody>
          <HelpBody><em>Loading Reads</em></HelpBody>
          <HelpBody>The number of reads that were used at input for the Porechop software will be displayed</HelpBody>
          <HelpBody><em>Looking for known adapter sets</em></HelpBody>
          <HelpBody>The adapters in the Porechop database will be listed. The percent identity (%ID) at the start or end of the read will be displayed. Since adapters are short and sequencing errors are present, there may be several partial matches. The best match(es) will be highlighted.</HelpBody>
          <HelpBody><em>Trimming adapters from read ends</em></HelpBody>
          <HelpBody>If adapter(s) are identified, they will be listed here.</HelpBody>
          <HelpCallout title="Concept — Why Remove Adapter Sequences?" id="blue-line-nanopore-adapter-concept">
            <HelpBody>Nanopore library preparation adds adapter sequences to enable DNA to pass through the pore. Indices (also called barcodes) allow labeling of specific samples which might all be combined (multiplexed) in a sequencing reaction.</HelpBody>
            <HelpBody>These adapters:</HelpBody>
            <HelpList>
              <HelpListItem>Are not part of the biological sequence.</HelpListItem>
              <HelpListItem>Can appear in alignments as mismatches or insertions.</HelpListItem>
              <HelpListItem>Must be removed to avoid distorting consensus sequences.</HelpListItem>
            </HelpList>
          </HelpCallout>
        </HelpSubsection>
        <HelpSubsection title="Medaka" id="blue-line-nanopore-medaka">
          <HelpBody>Medaka is a software tool that builds consensus sequences from nanopore data. These consensus sequences are then visualized using the Integrative Genomics Viewer (IGV).</HelpBody>
          <HelpOrderedList>
            <HelpListItem>
              Run Medaka using your preferred approach:
              <HelpOrderedList type="a">
                <HelpListItem>Click “Medaka All” to run Medaka with default settings</HelpListItem>
                <HelpListItem>Click <NotStartedOutlined /> to run Medaka on samples individually</HelpListItem>
              </HelpOrderedList>
            </HelpListItem>
            <HelpListItem>Review your Medaka results</HelpListItem>
          </HelpOrderedList>
          <HelpBody><strong>Medaka Report:</strong></HelpBody>
          <HelpBody>Medaka will generate an alignment of the provided reads to generate a consensus sequence. The browser shows the position in basepairs, with a consensus read, histogram of read depth, followed by individual aligned reads. By default, colors indicate sequence differences between the consensus and a given read. As you increase the zoom of the visualization, you can see individual sequence differences and the consensus sequence. The calculated consensus sequence will be automatically available in DNA Subway.</HelpBody>
          <HelpCallout title="Note" variant="note">
            <HelpList>
              <HelpListItem>In some cases, your alignment may contain reads that did not map to a single consensus sequence. An extraneous read or reads may generate a separate pileup, and an additional consensus sequence will be output by Medaka.</HelpListItem>
            </HelpList>
          </HelpCallout>
        </HelpSubsection>
        <HelpSubsection title="Consensus sequences" id="blue-line-nanopore-consensus">
          <HelpBody>Consensus sequences are the primary output of the edit step. You can view and download your sequences here.</HelpBody>
          <HelpCallout title="Note" variant="note">If more than one consensus sequence was generated by Medaka, each consensus will appear here appended with the alignment position.</HelpCallout>
          <HelpOrderedList>
            <HelpListItem>The menu button next to each consensus sequence allows you to view the sequence and save it to your collection. From the view menu you may also copy the sequence to the clipboard or download as a fasta or text file.</HelpListItem>
          </HelpOrderedList>
        </HelpSubsection>
      </HelpTab>
      </HelpTabs>
      <HelpTabLabel heading="Analyze" />
      <HelpSubsection title="ANALYZE — BLAST, MUSCLE, PHYLIP" id="blue-line-analyze">
        <HelpBody>This stop contains the primary analysis tools for the Blue Line. You can search for similar sequences using BLAST, align sequences using MUSCLE, and compute phylogenetic trees using PHYLIP.</HelpBody>
        <HelpBody>Once sequences are cleaned, they are ready for analysis.</HelpBody>
        <HelpBody>Analysis tools:</HelpBody>
        <HelpOrderedList>
          <HelpListItem>BLASTn — Identify closest matches in public databases</HelpListItem>
          <HelpListItem>MUSCLE — Align sequences to compare similarity</HelpListItem>
          <HelpListItem>PHYLIP — Build phylogenetic trees (NJ or ML)</HelpListItem>
        </HelpOrderedList>
        <HelpBody>These tools allow species identification, comparison among samples, and exploration of sequence relationships.</HelpBody>
      </HelpSubsection>
      <HelpSubsection title="BLASTn — Search databases for matches" id="blue-line-blast">
        <HelpBody>Use BLAST to find the closest known sequences. The BLASTn stop will search a customized database of publicly available DNA sequences to search for a match. It is important to keep in mind that a BLAST match is not a definitive identification, merely a result that indicates what is the best match amongst the available sequences to search.</HelpBody>
        <HelpOrderedList>
          <HelpListItem>Under “Select reads to BLAST,” choose one or more sequences.</HelpListItem>
          <HelpListItem>Click “BLAST.”</HelpListItem>
          <HelpListItem>When results appear, expand the results table.</HelpListItem>
          <HelpListItem>Sort columns or view details for each match.</HelpListItem>
          <HelpListItem>Select sequences to import and click “Add to Project;” this enables you to include BLAST hits in subsequent analyses (e.g., MUSCLE and phylogenetic tree construction).</HelpListItem>
        </HelpOrderedList>
        <HelpCallout title="Notes" variant="note">
          <HelpList>
            <HelpListItem>BLAST results indicate similarity, not a definitive identification.</HelpListItem>
            <HelpListItem>Short or low-quality reads may produce weak or no matches.</HelpListItem>
          </HelpList>
        </HelpCallout>
        <HelpCallout title="Tips" variant="tip">
          <HelpList>
            <HelpListItem>Results from your BLAST matches (hits) will appear in the “Project Files” menu of the “Select” stop under the subheading “Hit.” At the “Select” stop you can click on these sequence hits and save them to your sequence collection for future use.</HelpListItem>
          </HelpList>
        </HelpCallout>
        <HelpCallout title="Concept — How to Interpret BLAST Results" id="blue-line-blast-concept">
          <HelpBody>BLAST compares your sequence to millions of known sequences.</HelpBody>
          <HelpBody><strong>Key values:</strong></HelpBody>
          <HelpList>
            <HelpListItem>Percent Identity — How similar your sequence is to the match.</HelpListItem>
            <HelpListItem>Alignment Length — How much of your sequence aligns to a match.</HelpListItem>
            <HelpListItem>E-value — A measure of probability that a match observed would occur by chance (i.e., between sequences that don’t share any common ancestry).</HelpListItem>
          </HelpList>
          <HelpBody><strong>Interpreting:</strong></HelpBody>
          <HelpList>
            <HelpListItem>A high-identity, long alignment usually suggests a close species match.</HelpListItem>
            <HelpListItem>Short or low-identity hits should be treated cautiously.</HelpListItem>
            <HelpListItem>Absence of a match may indicate low sequence quality or an unrepresented species.</HelpListItem>
          </HelpList>
        </HelpCallout>
      </HelpSubsection>
      <HelpSubsection title="MUSCLE — Multiple sequence alignment" id="blue-line-muscle">
        <HelpBody>Use MUSCLE to align sequences for comparison. MUSCLE, aligns across multiple sequences (e.g., imported sequences, consensus sequences, or BLAST hits). The purpose is to examine sequences from the same gene or region of DNA, ideally across diverse samples (i.e., different species) to identify differences and similarities. For example, looking at the same gene across multiple species can reveal which nucleotides have tended to remain the same (conserved) or which nucleotides have changed over time (diverged), including across speciation.</HelpBody>
        <HelpOrderedList>
          <HelpListItem>Select at least three sequences to align; you can choose from your consensus, imported sequences, or imported BLAST hits.</HelpListItem>
          <HelpListItem>Click “MUSCLE.”</HelpListItem>
          <HelpListItem>
            Review alignment tracks:
            <HelpList>
              <HelpListItem>
                <strong>“Sequence Conservation”</strong> shows a histogram of conserved nucleotides. The maximum high of each bar indicates 100% conservation across all sequences in the alignment.
              </HelpListItem>
              <HelpListItem>
                <strong>“Sequence Variation”</strong> highlights when a nucleotide at any given position differs from the computed consensus nucleotide. At each position, one or more colors indicate the type of different nucleotide(s) at the position (Green: A, Red: T, Blue: C, Black: G). A single bar may have up to three different colors, indicating that at that position, all nucleotides are represented in the sequences aligned.
              </HelpListItem>
              <HelpListItem>
                <strong>“Consensus”</strong> shows the most common nucleotide present at each position.
              </HelpListItem>
              <HelpListItem>
                All other tracks are those selected for alignment. Where a “.” appears, the aligned sequence has the same nucleotide as the consensus. Where a “-” appears, that nucleotide is missing in the sequence. The actual nucleotide is only shown when it differs from the consensus. 
              </HelpListItem>
            </HelpList>
          </HelpListItem>
          <HelpListItem>Use zoom tools for detailed inspection.</HelpListItem>
          <HelpListItem>Click “Seq. Similarity Table” to view pairwise percent similarity.</HelpListItem>
          <HelpListItem>Click “Auto Trim” to create a trimmed alignment for PHYLIP; this will restrict the sequence to the portion of the alignment where all sequences have nucleotide data</HelpListItem>
        </HelpOrderedList>
        <HelpCallout title="Notes" variant="note">
          <HelpList>
            <HelpListItem>Significantly shorter sequences may greatly reduce the final alignment length.</HelpListItem>
          </HelpList>
        </HelpCallout>
        <HelpCallout title="Concept — Why Align Sequences?" id="blue-line-muscle-concept">
          <HelpBody>Multiple sequence alignment allows you to compare homologous positions across sequences.</HelpBody>
          <HelpBody>Alignments reveal:</HelpBody>
          <HelpList>
            <HelpListItem>Conserved nucleotides — positions unchanged across speciation.</HelpListItem>
            <HelpListItem>Variable nucleotides — differences that may indicate species divergence.</HelpListItem>
            <HelpListItem>Insertions/deletions — represented by gaps (“-”).</HelpListItem>
          </HelpList>
          <HelpBody>Good alignments:</HelpBody>
          <HelpList>
            <HelpListItem>Ensure that PHYLIP analyzes true homologous positions</HelpListItem>
            <HelpListItem>Improve visualization of relationships among samples</HelpListItem>
          </HelpList>
        </HelpCallout>
      </HelpSubsection>
      <HelpSubsection title="PHYLIP — Phylogenetic tree construction" id="blue-line-phylip">
        <HelpBody>PHYLIP uses two computational methods—Neighbor Joining (NJ) or Maximum Likelihood (ML) to infer relationships between homologous sequences. Both methods require an alignment from MUSCLE.</HelpBody>
        <HelpBody><em>PHYLIP ML</em></HelpBody>
        <HelpOrderedList>
          <HelpListItem>Select one sequence to serve as the “Outgroup.”</HelpListItem>
          <HelpListItem>Click “Submit”</HelpListItem>
          <HelpListItem>
            Examine your results:
            <HelpOrderedList type="a">
              <HelpListItem>
                You can enable branch lengths using the “Branch Distance” toggle.
              </HelpListItem>
              <HelpListItem>
                You can move and adjust the level of zoom using the “Interactive Tree” toggle
              </HelpListItem>
              <HelpListItem>
                Click the “Tidy Tree” button to view your tree in an interactive application with additional tree manipulation features.
              </HelpListItem>
            </HelpOrderedList>
          </HelpListItem>
          <HelpListItem>You can export your tree by clicking the “Download File” button.</HelpListItem>
        </HelpOrderedList>
        <HelpBody><em>PHYLIP NJ</em></HelpBody>
        <HelpOrderedList>
          <HelpListItem>Select one sequence to serve as the “Outgroup.”</HelpListItem>
          <HelpListItem>Click “Submit”</HelpListItem>
          <HelpListItem>
            Examine your results:
            <HelpOrderedList type="a">
              <HelpListItem>
                You can enable branch bootstrap values using the Bootstrap Value toggle.
              </HelpListItem>
              <HelpListItem>
                You can move and adjust the level of zoom using the “Interactive Tree” toggle
              </HelpListItem>
              <HelpListItem>
                Click the “Tidy Tree” button to view your tree in an interactive application with additional tree manipulation features.
              </HelpListItem>
            </HelpOrderedList>
          </HelpListItem>
          <HelpListItem>You can export your tree by clicking the “Download File” button.</HelpListItem>
        </HelpOrderedList>
        <HelpCallout variant="note" title="Note">
          <HelpList>
            <HelpListItem>DNA Subway is configured to create a “rooted” phylogenetic tree using your outgroup selection. You may choose any sequence to serve as your outgroup. If you have prior knowledge of how your sequences may be related (i.e. you hypothesize that one sequence is ancestral to all other sequences) it may be helpful to select this sequence as your outgroup.</HelpListItem>
          </HelpList>
        </HelpCallout>
        <HelpCallout title="Concept — What Can Phylogenetic Trees Tell Us?" id="blue-line-phylip-concept">
          <HelpBody>Phylogenetic trees represent hypothesized relationships among sequences.</HelpBody>
          <HelpBody>Important ideas:</HelpBody>
          <HelpList>
            <HelpListItem>Branch length may reflect genetic distance.</HelpListItem>
            <HelpListItem>Clades represent groups of closely related sequences.</HelpListItem>
            <HelpListItem>Bootstrap values estimate the confidence in branches.</HelpListItem>
          </HelpList>
          <HelpBody>Interpretation cautions:</HelpBody>
          <HelpList>
            <HelpListItem>Trees are hypotheses, not proofs of relatedness.</HelpListItem>
            <HelpListItem>Poor-quality or non-homologous sequences distort topology.</HelpListItem>
            <HelpListItem>Inclusion of distant or misaligned sequences can create misleading branches.</HelpListItem>
          </HelpList>
          <HelpBody>When used carefully, phylogenetic trees help visualize how your samples relate to known species.</HelpBody>
        </HelpCallout>
      </HelpSubsection>
      <HelpSubsection title="Glossary" id="blue-line-glossary">
        <HelpList>
        {glossaryTerms.map(({ term, definition }) => (
          <HelpListItem key={term}>
            <strong>{term}:</strong> {definition}
          </HelpListItem>
        ))}
        </HelpList>
      </HelpSubsection>
    </HelpSection>
  );
}

const glossaryTerms = [
  {
    term: "Adapter / Barcode Sequences",
    definition:
      "Short DNA sequences added during library preparation; they must be removed before analysis.",
  },
  {
    term: "Basecalling",
    definition:
      "Converting raw nanopore electrical signal data (e.g., POD5 files) into nucleotide sequences (FASTQ format).",
  },
  {
    term: "BLAST",
    definition:
      "A tool that compares a query DNA sequence to public databases to identify similar sequences.",
  },
  {
    term: "Consensus Sequence",
    definition:
      "A reconstructed sequence representing the most likely DNA sequence from multiple reads.",
  },
  {
    term: "DNA Barcode",
    definition:
      "A standardized DNA region used for species identification.",
  },
  {
    term: "FASTA Format",
    definition:
      "A text representation of biological sequence data. Each entry has a header beginning with “>” followed by sequence lines.",
  },
  {
    term: "Fastp",
    definition:
      "A tool for quality filtering and trimming of nanopore reads.",
  },
  {
    term: "GenBank (NCBI)",
    definition:
      "A publicly maintained repository of DNA sequences submitted by researchers worldwide.",
  },
  {
    term: "Homology / Homologous Sequences",
    definition:
      "DNA sequences that are inferred to share a common origin.",
  },
  {
    term: "Medaka",
    definition:
      "A tool that generates high‑accuracy consensus sequences from filtered nanopore reads.",
  },
  {
    term: "Multiple Sequence Alignment",
    definition:
      "A side‑by‑side arrangement of DNA sequences that reveals conserved and variable positions.",
  },
  {
    term: "MUSCLE",
    definition:
      "Alignment software that compares sequences and identifies conserved and variable positions.",
  },
  {
    term: "Nanopore Sequencing",
    definition:
      "A technique in which individual DNA molecules pass through nanoscale pores to generate long reads.",
  },
  {
    term: "Phred Score",
    definition:
      "A numerical score describing confidence in each DNA base call. Higher scores mean greater accuracy.",
  },
  {
    term: "PHYLIP",
    definition:
      "A suite of analysis tools used to construct phylogenetic trees (Neighbor Joining or Maximum Likelihood).",
  },
  {
    term: "Phylogenetic Tree",
    definition:
      "A branching diagram representing hypothesized relationships among sequences.",
  },
  {
    term: "Porechop",
    definition:
      "Software used to identify and remove adapters and barcodes from nanopore reads.",
  },
  {
    term: "Read Depth",
    definition:
      "The number of individual sequencing reads that contribute to a position in a consensus sequence.",
  },
  {
    term: "Sanger Sequencing",
    definition:
      "A method for sequencing short DNA fragments with high per‑base accuracy.",
  },
];
