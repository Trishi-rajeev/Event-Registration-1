package com.hackathon.backend.controller;

import com.hackathon.backend.entity.Event;
import com.hackathon.backend.entity.Ticket;
import com.hackathon.backend.repository.EventRepository;
import com.hackathon.backend.repository.TicketRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    @Autowired
    private TicketRepository ticketRepository;

    @Autowired
    private EventRepository eventRepository;

    @PostMapping("/register/{eventId}")
    public Ticket registerForEvent(@PathVariable Long eventId, @RequestBody Ticket ticket) {
        Event event = eventRepository.findById(eventId).orElseThrow(() -> new RuntimeException("Event not found"));
        ticket.setEvent(event);
        ticket.setRegistrationDate(LocalDateTime.now());
        return ticketRepository.save(ticket);
    }

    @GetMapping("/{id}")
    public Ticket getTicket(@PathVariable Long id) {
        return ticketRepository.findById(id).orElseThrow(() -> new RuntimeException("Ticket not found"));
    }
}
