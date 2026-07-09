/**
 * THE BLACKWOOD PROTOCOL — INTERFACE STATE DECELERATOR MATRIX
 */

document.addEventListener("DOMContentLoaded", () => {
    'use strict';

    // --- ENCRYPTED SCENARIO GAME DATA ARCHIVE ---
    const INTEL_CENTRAL_REGISTRY = Object.freeze({
        vanderbilt: {
            title: "DR. HELENA VANDERBILT // MEDICAL CHIEF",
            status: "TRACKING DETECTOR: CRYOGENIC LAB WING // UNIT 01",
            dialogue: [
                { s: "DETECTIVE READOUT", t: "Internal system metrics indicated a 14% cardiovascular fluctuation when tracking Vance's laboratory hours." },
                { s: "VANDERBILT", t: "Arthur was stepping beyond ethical lines with the archaic strains we excavated from deep sub-ice sheets. I directly threatened to disable his access keys. I wanted his project stopped... but I didn't erase his mainframe profiles." }
            ]
        },
        marlowe: {
            title: "CHIEF J. MARLOWE // SECURITY DIRECTOR",
            status: "TRACKING DETECTOR: STRUCTURAL PRESSURE CORES // UNIT 02",
            dialogue: [
                { s: "DETECTIVE READOUT", t: "Pneumatic airlock histories show zero manual card authentication streams during your maintenance rounds." },
                { s: "MARLOWE", t: "The outpost is rattling loose under this storm system. I was clearing sheet frost from the core ventilation valves manually. If network histories logged anomalies, an execution script was staged long before I went into the wind." }
            ]
        },
        kovacs: {
            title: "TECH LEO KOVACS // SYSTEMS ENGINEER",
            status: "TRACKING DETECTOR: TELEMETRY DOWNLINK DISH // UNIT 03",
            dialogue: [
                { s: "DETECTIVE READOUT", t: "Mainframe diagnostics isolated a hardware loop spoofing signature configured to your workbench terminal." },
                { s: "KOVACS", t: "Any desk terminal on this network can map a hardware mask loop if they know the node codes! Look at the physics: why was Vance's physical retinal pass card resting on his pristine table block? He wore it locked around his neck. Someone placed it there post-mortem." }
            ]
        },
        scene: {
            title: "CRIME SCENE MONITORING // DATA HUB CORE 04",
            status: "DIAGNOSTIC ALARM: DIRECT DIRECTORY DELETION DETECTED",
            dialogue: [
                { s: "FORENSIC SYSTEM", t: "Target Profile: Dr. Arthur Vance. Verification: Fatal Asphyxiation. Automated environment locks bypassed manually at 02:14 AM." },
                { s: "FORENSIC SYSTEM", t: "Primary Research Core Directory Data: Overwritten [100% File Purge executed via Local Master Key Override]." }
            ]
        },
        keycard: {
            title: "VAULT ASSET MAPPING // REF_09A",
            status: "DIAGNOSTIC CAPTURE: HIGH-SECURITY RETINAL CHIP",
            dialogue: [
                { s: "DECRYPTION RUNTIME", t: "Physical authorization key mapped to Dr. Vance. Recovered entirely clean on the laboratory side-deck. Electrostatic testing shows all surface oil signatures and fingerprint traces were neutralized." }
            ]
        },
        logs: {
            title: "VAULT ASSET MAPPING // MAIN OPERATIONAL CHRONO",
            status: "DIAGNOSTIC CAPTURE: SYSTEM POWER LOG OVERFLOW",
            dialogue: [
                { s: "DECRYPTION RUNTIME", t: "At exactly 02:14:02 AM, telemetry logged a localized thermal feedback surge. Security fail-safes opened the magnetic emergency locks inside the server node to shield core computing components." }
            ]
        }
    });

    // --- INSTANTIATE ELEMENT REGISTRIES ---
    const tabTriggers = document.querySelectorAll(".tab-trigger");
    const panelViews = document.querySelectorAll(".panel-view");
    const sectorNodes = document.querySelectorAll(".sector-node");
    const evidenceAssets = document.querySelectorAll(".evidence-asset");
    const liveFeedDisplay = document.getElementById("live-feed");

    if (!liveFeedDisplay) return; // Structural protection hatch

    // =========================================================================
    // COORD LAYER INTERACTION HANDLING (TABS INTERACTION)
    // =========================================================================
    const processTabSwap = (selectedTab) => {
        const designatedMode = selectedTab.getAttribute("data-mode");
        const targetedPanel = document.getElementById(`pane-${designatedMode}`);

        if (!targetedPanel) return;

        tabTriggers.forEach(trigger => {
            trigger.classList.remove("active");
            trigger.setAttribute("aria-selected", "false");
        });
        panelViews.forEach(view => {
            view.classList.remove("active");
            view.setAttribute("aria-hidden", "true");
        });

        selectedTab.classList.add("active");
        selectedTab.setAttribute("aria-selected", "true");
        
        targetedPanel.classList.add("active");
        targetedPanel.setAttribute("aria-hidden", "false");
    };

    tabTriggers.forEach(tab => {
        tab.addEventListener("click", (e) => processTabSwap(e.currentTarget));
    });

    // =========================================================================
    // TRANSCRIPT DATA DELIVERY PIPELINE
    // =========================================================================
    const loadContentToStream = (identityKey) => {
        const archivePayload = INTEL_CENTRAL_REGISTRY[identityKey];

        if (!archivePayload) return; // Drop safely if key mapping breaks

        const generatedHtmlLines = archivePayload.dialogue.map(node => {
            const isAgentFormatting = (node.s === "DETECTIVE READOUT" || node.s === "FORENSIC SYSTEM" || node.s === "DECRYPTION RUNTIME");
            return `
                <div class="stream-node ${isAgentFormatting ? 'agent-style' : ''}">
                    <strong>${node.s}</strong>
                    <p>"${node.t}"</p>
                </div>
            `;
        }).join("");

        liveFeedDisplay.innerHTML = `
            <div class="intel-frame-header">
                <h2 class="intel-frame-title">${archivePayload.title}</h2>
                <div class="intel-frame-sub">${archivePayload.status}</div>
            </div>
            <div class="stream-pipeline">
                ${generatedHtmlLines}
            </div>
        `;
    };

    // Attach tracking listeners directly to gameplay interface vectors
    sectorNodes.forEach(node => {
        node.addEventListener("click", (e) => {
            const dataKey = e.currentTarget.getAttribute("data-intel");
            if (dataKey) loadContentToStream(dataKey);
        });
    });

    evidenceAssets.forEach(asset => {
        asset.addEventListener("click", (e) => {
            const dataKey = e.currentTarget.getAttribute("data-intel");
            if (dataKey) loadContentToStream(dataKey);
        });
    });
});