package com.berrring.telemetry;

import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api")
public class TelemetryController {

    private final TelemetryService service;

    public TelemetryController(TelemetryService service) {
        this.service = service;
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("service", "drift-java-spring", "status", "ok");
    }

    @GetMapping("/tracks")
    public List<TelemetryService.TrackInfo> tracks() {
        return service.listTracks();
    }

    @PostMapping("/telemetry/analyze")
    public TelemetryService.LapSummary analyze(@RequestBody List<TelemetryService.Sample> samples) {
        return service.analyze(samples);
    }
}
