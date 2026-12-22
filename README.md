# QUIET — Deep Calm & Sleep

**방과 휴식을 위한 심신안정 · 수면 사운드 웹앱 (v0.1)**  
운전·이동용 `NOCAN`에서 성격을 분리해, 침대 곁에서 쓰는 **네 가지 소리 + 석양 디밍 타이머 + 일출 기상 모드**를 담았습니다.

**GitHub Pages:** https://marcopark703.github.io/quiet/

---

## v0.1 기능

### 1. 네 가지 결 (Web Audio API 실시간 합성 + Zen Bowl CC0 실녹음)
| 프리셋 | 내용 |
| --- | --- |
| **Deep Brown** | 브라운 노이즈 + 분당 약 5.5회(≈0.09Hz) 아주 미세한 호흡 파동 (호흡 파동 on/off 토글) |
| **Pink Drift** | 핑크 노이즈(Paul Kellet 필터) + 따뜻한 로우패스 + 아주 느린 표류 |
| **Zen Bowl** | 실제 티베트 싱잉볼 CC0 실녹음(서로 다른 음높이 2종) 타격 스케줄 — 긴 여운이 끝나면 3~7초 여백 후 다시 울림. 타격마다 볼륨 72~100%, 가끔은 천천히 스며드는 어택으로 변화를 주고, 정지·전환 시 타이머를 정리합니다. 음원 로드 실패 시에만 합성 보이스로 폴백 |
| **Sunset Dim** | 소리 없이 화면 빛만 남기는 석양 디밍 전용 모드 |

- 마스터 볼륨 슬라이더, 재생 시작·정지·프리셋 전환 모두 부드러운 페이드인/아웃.
- 기본 표시음 60%에서 시작하며, 설정은 브라우저에 저장됩니다.

### 2. 석양 디밍 타이머
- 취침 타이머: `15분 / 30분 / 45분 / 60분 / 계속`.
- **`화면 디밍 함께 켜기`** 토글(기본 ON):
  - **Screen Wake Lock API**로 화면 자동 꺼짐 방지(지원 여부 표시).
  - 전체 화면 호흡 일렁임 오버레이 — **호박빛 → 짙은 붉은빛 → 타이머 끝에 `#000000` 완전 검정(OLED 소등)** + 마지막 45초 소리 페이드아웃.
  - **화면 아무 곳이나 한 번 탭하면 바로 빠져나오는 안전장치.** (오디오 재생 중에는 소리가 계속되고, Sunset Dim은 탭하면 세션이 끝납니다.)
  - `계속` 모드에서는 서서히 잦아든 호박빛 무드등으로 머뭅니다.

### 3. 일출 기상 모드 (충전 거치대 모드)
- 기상 시각(`HH:MM`) · 기상 사운드(**자연의 바람결 / 싱잉볼 / 핑크 노이즈 / Deep Brown**) · 밝아짐 구간(5분 / 10분 / 15분).
- **`거치대 대기 모드 시작`** → OLED `#000000` 완전 검정 대기 화면(작고 흐릿한 시계 + Wake Lock)으로 전환.
- 지정 시각의 밝아짐 구간부터 **짙은 붉은빛 → 주황 → 따뜻한 아침빛**으로 해가 떠오르며 선택한 소리가 페이드인. 화면을 탭하면 종료.

> **솔직한 안내** — 화면이 켜진 충전 거치대 모드에서 동작해요. 전원 버튼으로 잠그면 브라우저가 알람을 재울 수 있으니 폰 기본 알람을 함께 두세요.

### 4. PWA
- `manifest.webmanifest`, 아이콘(SVG·192·512 PNG), 최소 오프라인 셸(`sw.js`) 포함. Android Chrome/삼성 인터넷에서 "홈 화면에 추가"로 독립 실행이 가능합니다.

---

## 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 단일 HTML·CSS·JS 앱 (빌드 도구 없음) |
| `manifest.webmanifest` | PWA 매니페스트 |
| `quiet-icon.svg` · `quiet-icon-192.png` · `quiet-icon-512.png` | 앱 아이콘 |
| `sw.js` | 정적 셸 캐시(오프라인 대비) |
| `assets/zen-bowl-real.mp3` · `assets/zen-bowl-real-2.mp3` | Zen Bowl용 CC0 실제 싱잉볼 녹음 2종(96kbps MP3, 합계 약 1.1MB) |

## NOCAN 참고

`NOCAN`(`sound.js` › `noiseBuffer`)의 **브라운/핑크 노이즈 버퍼 생성 방식**만 이식했습니다.

- 브라운: `last = (last + 0.025·w) / 1.025`
- 핑크: Paul Kellet 7-폴 필터
- RMS 정규화 → ±0.85 클램프 → 마지막 80ms를 앞머리로 크로스페이드해 루프 이음새 완화

`NOCAN` 저장소는 이번 작업에서 **수정하지 않았습니다.**

## 음원 출처 · 라이선스

Zen Bowl의 실제 싱잉볼 소리는 모두 **CC0 1.0 (Public Domain)** 음원입니다.

| 파일 | 원본 | 저작자 | 라이선스 |
| --- | --- | --- | --- |
| `assets/zen-bowl-real.mp3` | [TIBETAN BOWL - 1 (Freesound #518705)](https://freesound.org/people/SamuelGremaud/sounds/518705/) | SamuelGremaud | [CC0 1.0](http://creativecommons.org/publicdomain/zero/1.0/) |
| `assets/zen-bowl-real-2.mp3` | [TIBETAN BOWL - 3 (Freesound #518703)](https://freesound.org/people/SamuelGremaud/sounds/518703/) | SamuelGremaud | [CC0 1.0](http://creativecommons.org/publicdomain/zero/1.0/) |

- 원본은 ZOOM H4N Pro로 녹음된 48kHz/24bit 스테레오(60.4초, 52.5초)입니다. Freesound 공개 프리뷰(48kHz 스테레오 MP3)를 내려받아 앞·뒤 무음을 정리하고, 두 볼의 체감 음량을 맞춘 뒤 96kbps MP3로 재인코딩했습니다(48.6초 · 44.6초, 합계 약 1.1MB).
- 그 밖의 Deep Brown · Pink Drift · 자연의 바람결 소리는 기존대로 브라우저에서 실시간 합성하며 외부 음원이 없습니다.

## 주의사항

- Brown · Pink · 바람결 소리는 모두 브라우저에서 실시간으로 합성합니다. Zen Bowl만 CC0 실녹음 MP3 2개(합계 약 1.1MB)를 불러 재생합니다.
- 브라우저 정책상 소리는 **사용자의 재생 버튼 조작 이후**에 시작됩니다.
- 일출 기상 모드는 **화면이 켜진 상태**를 전제로 합니다. 전원 버튼으로 화면을 잠그거나 브라우저를 백그라운드로 내리면 OS가 페이지를 재워 소리가 늦거나 나지 않을 수 있습니다. **폰 기본 알람을 함께 두세요.**
- Screen Wake Lock은 HTTPS(또는 localhost)에서만 동작하며, 브라우저·기기 지원 여부에 따라 달라집니다. 앱 안에 지원 여부가 표시됩니다.
- 심신안정·수면을 돕는 사운드 도구이며 의료 목적의 기기가 아닙니다. 편안한 낮은 음량으로 사용하세요.

## 로컬 실행

```bash
python3 -m http.server 8000
# http://localhost:8000/
```

`localhost` 또는 HTTPS에서 Wake Lock·서비스 워커·PWA 설치가 정상 동작합니다.
