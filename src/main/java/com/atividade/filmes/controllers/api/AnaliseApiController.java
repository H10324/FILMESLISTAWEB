/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.atividade.filmes.controllers.api;

import com.atividade.filmes.model.Analise;
import com.atividade.filmes.model.Filme;
import com.atividade.filmes.repositories.AnaliseRepository;
import com.atividade.filmes.repositories.FilmeRepository;
import java.util.List;
import java.util.Optional;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 *
 * @author ThinkPad
 */
@RestController
@RequestMapping("/api/analises")
public class AnaliseApiController {

    private final AnaliseRepository analiseRepository;
    private final FilmeRepository filmeRepository;

    public AnaliseApiController(AnaliseRepository analiseRepository, FilmeRepository filmeRepository) {
        this.analiseRepository = analiseRepository;
        this.filmeRepository = filmeRepository;
    }

    @PostMapping
    public ResponseEntity<?> adicionarAnalise(@RequestBody Analise analise) {
        if (analise.getFilme() == null || analise.getFilme().getId() == null) {
            return ResponseEntity.badRequest().body("O filme associado precisa ter um ID.");
        }

        Optional<Filme> filmeExistente = filmeRepository.findById(analise.getFilme().getId());
        

        if (filmeExistente.isEmpty()) {
            return ResponseEntity.badRequest().body("Filme com ID " + analise.getFilme().getId() + " não encontrado.");
        }

        analise.setFilme(filmeExistente.get());
        Analise analiseSalva = analiseRepository.save(analise);
        

        return ResponseEntity.ok(analiseSalva);
    }

    @GetMapping
    public List<Analise> listarAnalises() {
        return analiseRepository.findAll();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Analise> atualizarAnalise(@PathVariable Long id, @RequestBody Analise novaAnalise) {
    return analiseRepository.findById(id)
        .map(analise -> {
            analise.setAnalise(novaAnalise.getAnalise());
            analise.setNota(novaAnalise.getNota());
            Analise atualizada = analiseRepository.save(analise);
            return ResponseEntity.ok(atualizada);
        })
        .orElse(ResponseEntity.notFound().build());
}

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> deletarAnalise(@PathVariable Long id) {
    return analiseRepository.findById(id)
        .map(analise -> {
            analiseRepository.delete(analise);
            return ResponseEntity.noContent().build();
        })
        .orElse(ResponseEntity.notFound().build());
}

}