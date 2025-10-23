/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package com.atividade.filmes.controllers.api;

import com.atividade.filmes.model.Filme;
import com.atividade.filmes.repositories.FilmeRepository;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


/**
 *
 * @author ThinkPad
 */
@RestController
@RequestMapping("/api/filmes")
public class FilmeApiController {

    private final FilmeRepository filmeRepository;

    public FilmeApiController(FilmeRepository filmeRepository) {
        this.filmeRepository = filmeRepository;
    }

    @GetMapping
    public List<Filme> listarFilmes() {
        return filmeRepository.findAll();
    }

    @PostMapping
    public Filme adicionarFilme(@RequestBody Filme filme) {
        return filmeRepository.save(filme);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Filme> atualizarFilme(@PathVariable Long id, @RequestBody Filme detalhes) {
        return filmeRepository.findById(id)
            .map(filme -> {
                filme.setTitulo(detalhes.getTitulo());
                filme.setSinopse(detalhes.getSinopse());
                filme.setGenero(detalhes.getGenero());
                filme.setAnoLancamento(detalhes.getAnoLancamento());
                return ResponseEntity.ok(filmeRepository.save(filme));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> deletarFilme(@PathVariable Long id) {
        return filmeRepository.findById(id)
            .map(filme -> {
                filmeRepository.delete(filme);
                return ResponseEntity.noContent().build();
            })
            .orElse(ResponseEntity.notFound().build());
    }
}