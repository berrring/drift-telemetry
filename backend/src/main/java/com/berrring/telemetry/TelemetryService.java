package com.berrring.telemetry;

import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class TelemetryService {

    public record Sample(double speedKmh, double latG, double lonG, int brakePct) {}
    public record LapSummary(double maxSpeedKmh, double peakLatG, int brakingZones, double avgSpeedKmh) {}
    public record TrackInfo(String id, String name, String bestLap, String car) {}

    public List<TrackInfo> listTracks() {
        return List.of(
            new TrackInfo("hakone", "Hakone Touge", "02:14.821", "RX-7 FD3S"),
            new TrackInfo("tsukuba", "Tsukuba TC2000", "00:59.442", "S2000 AP2"),
            new TrackInfo("suzuka", "Suzuka West", "01:52.194", "GT-R R34")
        );
    }

    public LapSummary analyze(List<Sample> samples) {
        if (samples == null || samples.isEmpty()) {
            return new LapSummary(0, 0, 0, 0);
        }
        double maxSpeed = 0, peakG = 0, sumSpeed = 0;
        int brakingZones = 0;
        boolean inBrake = false;
        for (Sample s : samples) {
            maxSpeed = Math.max(maxSpeed, s.speedKmh());
            peakG = Math.max(peakG, Math.abs(s.latG()));
            sumSpeed += s.speedKmh();
            if (s.brakePct() >= 25 && !inBrake) {
                brakingZones++;
                inBrake = true;
            } else if (s.brakePct() < 10) {
                inBrake = false;
            }
        }
        return new LapSummary(maxSpeed, peakG, brakingZones, sumSpeed / samples.size());
    }
}
