# North America Healthcare Perimeter Exposure Dataset (November 2026)

Public anonymized aggregate dataset, strictly passive methodology, and HIPAA / PHIPA / PIPEDA remediation checklist for the **North America Healthcare Perimeter Exposure Snapshot** published by [cybrxprt](https://www.cybrxprt.com/healthcare-exposure) (the cybersecurity subsidiary of [247Techify](https://www.247techify.com)).

- **Interactive Report:** https://www.cybrxprt.com/healthcare-exposure
- **Downloadable PDF Brief:** https://www.cybrxprt.com/reports/cybrxprt-healthcare-exposure-2026.pdf
- **Live JSON Endpoint:** https://www.cybrxprt.com/data/north-america-healthcare-exposure.json
- **Check Your Own Perimeter Passively:** https://www.cybrxprt.com/tools/exposure-check

---

## Executive Summary (`2026-11-29`)

Using strictly passive Shodan `/shodan/host/count` aggregate queries, cybrxprt measured internet-facing clinical imaging (`DICOM`), messaging (`HL7 MLLP`, `Mirth Connect`), clinical API (`FHIR`), and EHR portal (`OpenEMR`, `OHIF`, `Orthanc`) exposure across the United States and Canada.

| Metric | Observed Value |
| :--- | :--- |
| **Exposed Clinical Endpoints (US & Canada)** | **3,562** |
| **United States Endpoints** | **3,394** (`95.3%`) |
| **Canada Endpoints** | **168** (`4.7%`) |
| **DICOM Imaging Endpoints Without TLS** | **2,477 of 2,497 (`99.2%`)** |
| **Overall Plaintext Protocol Share** | **82.3%** (`2,932` of `3,562`) |
| **Passively Indexed CVE-Flagged Endpoints** | **235** |
| **Collection Date & Method** | `2026-11-29` (Shodan `/shodan/host/count` only) |

### Breakdown by Clinical Protocol Cohort

| Protocol Cohort | NA Total | US | Canada | Plaintext | TLS | CVE Flagged |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **DICOM Medical Imaging (PACS)** | 2,497 | 2,371 | 126 | 2,477 (`99.2%`) | 20 | 0 |
| **HL7 FHIR Clinical APIs** | 411 | 403 | 8 | 98 (`23.8%`) | 313 | 36 |
| **OpenEMR Clinical Portals** | 381 | 366 | 15 | 174 (`45.7%`) | 207 | 127 |
| **OHIF Web DICOM Viewers** | 150 | 142 | 8 | 68 (`45.3%`) | 82 | 65 |
| **HL7 v2 MLLP Messaging (Port 2575)** | 80 | 74 | 6 | 80 (`100.0%`) | 0 | 1 |
| **Mirth Connect Integration Engines** | 26 | 23 | 3 | 26 (`100.0%`) | 0 | 0 |
| **Orthanc PACS Web Consoles** | 17 | 15 | 2 | 9 (`52.9%`) | 8 | 6 |

### Regional Breakdown & Network Concentration

- **Top US States:** Virginia (`927`), Texas (`459`), California (`364`), New York (`221`), Washington (`180`), Oregon (`145`), New Jersey (`138`), Ohio (`132`), Iowa (`128`), Missouri (`93`). States with `< 3` observations are suppressed into `"Other US states (<3 each)"`.
- **Canadian Provinces:** Ontario (`100`), Quebec (`57`), Alberta (`5`), British Columbia (`4`), Other Canadian provinces `<3 each` (`2`).
- **Anonymized Network Category Mix (North America):** Cloud & Hyperscalers (`59.0%`), Enterprise / Hosting / Regional Networks (`25.6%`), Healthcare / Academic / Research (`8.1%`), Telecom & ISP (`7.4%`).

See the complete aggregate JSON dataset in [`data/summary.json`](./data/summary.json).

---

## Strictly Passive Methodology & Privacy Safeguards

1. **Zero Active Probing:** cybrxprt sent zero packets, DICOM `A-ASSOCIATE-RQ` associations, HL7 MLLP messages, or HTTP requests to any clinical server. All figures originate strictly from Shodan aggregate `/shodan/host/count` snapshots.
2. **Zero Victim Identifiers Published:** No IP addresses, hostnames, banners, AE titles, patient data, or individual hospital/clinic names are collected, stored, or published. Small states/provinces (`< 3` services) are rolled into `Other`, and Shodan ASN `org` facets are bucketed solely into 4 anonymized network categories.
3. **Perimeter Visibility vs Exploitation:** An indexed port indicates internet reachability, not confirmed unauthenticated PHI access. Some endpoints enforce application-level AE title allowlists, mTLS, or login controls.

---

## Five-Step Remediation Action Plan (HIPAA / PHIPA / PIPEDA)

1. **Inventory Public Clinical Gateways:** Map every PACS node, modality router, HL7 engine, FHIR API, OpenEMR login, and OHIF viewer on public IPv4 blocks, cloud security groups, and branch ISP links.
2. **Pull Raw DICOM (`104`, `11112`, `4242`) & HL7 MLLP (`2575`) Off `0.0.0.0/0`:** Remove internet port-forwards and permissive ingress rules immediately.
3. **Enforce DICOM TLS (`2762`) & Private Tunnels:** Wrap cross-site DICOM under NEMA PS3.15 TLS and encapsulate HL7 MLLP inside site-to-site IPsec VPNs or zero-trust access brokers.
4. **Patch & Gate Web Consoles:** Prioritize patching across internet-facing OpenEMR, Orthanc, OHIF, FHIR, and Mirth Connect portals (`235` CVE-flagged hosts) and enforce SSO + MFA.
5. **Monitor Perimeter Drift Passively:** Re-verify domains and IPs passively after network changes via [`cybrxprt.com/tools/exposure-check`](https://www.cybrxprt.com/tools/exposure-check).

---

## Verification

Run the schema and privacy test suite:

```bash
node --test
```

## Citation

```bibtex
@techreport{cybrxprt2026healthcare,
  author       = {{cybrxprt}},
  title        = {North America Healthcare Perimeter Exposure Snapshot (November 2026 Edition)},
  institution  = {cybrxprt (247Techify)},
  year         = {2026},
  month        = {11},
  url          = {https://www.cybrxprt.com/healthcare-exposure}
}
```

## License

This anonymized aggregate dataset and documentation are licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)**. See [`LICENSE`](./LICENSE).
