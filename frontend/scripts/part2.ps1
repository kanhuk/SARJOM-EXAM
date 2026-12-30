$p = 'C:\SARJOM_EXAM\frontend\src\lib\notes-pyq.ts'
$raw = [System.IO.File]::ReadAllText($p)
$part2Rich = @{
  'laxmikanth-13-parliamentary-system' = @(@{ id='ps1'; heading='Features & British vs Indian Model'; subTopic='Core System'; body='Nominal vs real executive, majority party rule, collective responsibility (Art. 75).'; trapNote='PM can be from either House.' })
  'laxmikanth-14-federal-system' = @(@{ id='fs1'; heading='Federal vs Unitary Features'; subTopic='Structure'; body='Dual polity, division of powers, integrated judiciary, All-India Services.'; trapNote='Federation word is not in the Constitution.' })
  'laxmikanth-15-centre-state-relations' = @(@{ id='cs1'; heading='Legislative, Administrative & Financial'; subTopic='Arts. 245-293'; body='Seventh Schedule lists, grants-in-aid (Arts. 275 & 282), Sarkaria & Punchhi.'; trapNote='Art. 249 lets Rajya Sabha enable State List law.' })
  'laxmikanth-16-inter-state-relations' = @(@{ id='is1'; heading='Councils, Disputes & Trade'; subTopic='Coordination'; body='Inter-State Council (Art. 263), Zonal Councils, river water disputes (Art. 262).'; trapNote='Zonal Councils are statutory, not constitutional.' })
  'laxmikanth-17-emergency-provisions' = @(@{ id='ep1'; heading='National, State & Financial Emergency'; subTopic='Arts. 352-360'; body='Arts. 352, 356, 360; 44th Amendment safeguards.'; trapNote='Arts. 20 & 21 cannot be suspended under Art. 359.' })
}
foreach ($slug in $part2Rich.Keys) {
  $secs = ($part2Rich[$slug] | ForEach-Object { '      { id: "' + $_.id + '", heading: "' + $_.heading + '", subTopic: "' + $_.subTopic + '", body: "' + $_.body + '", trapNote: "' + $_.trapNote + '" }' }) -join ",`n"
  $raw = [regex]::Replace($raw, '(?s)(slug:\s*"' + [regex]::Escape($slug) + '".*?sections:\s*\[).*?(\n\s*\])', '$1' + "`n" + $secs + '$2', 1)
}
[System.IO.File]::WriteAllText($p, $raw, (New-Object System.Text.UTF8Encoding($false)))
'Part 2 done'
